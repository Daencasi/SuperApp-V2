import { createClient as createAdminClient } from "@supabase/supabase-js";
import { after, NextResponse, type NextRequest } from "next/server";
import { callGemini } from "@/lib/gemini";
import { buildPrompt } from "@/lib/prompts";
import { getSupabaseEnv, getSupabaseSecretKey } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

type GenerateRequestBody = {
  appSlug?: unknown;
  inputs?: unknown;
};

type MicroAppPromptRow = {
  id: string;
  prompt_template: string;
};

function isInputRecord(value: unknown): value is Record<string, string> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }

  return Object.values(value).every((item) => typeof item === "string");
}

function createAdminSupabase() {
  const env = getSupabaseEnv();
  const secretKey = getSupabaseSecretKey();

  if (!env || !secretKey) {
    return null;
  }

  return createAdminClient(env.url, secretKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

async function processAppRequest(executionId: string, appSlug: string, inputs: Record<string, string>) {
  const supabase = createAdminSupabase();

  if (!supabase) {
    return;
  }

  try {
    try {
      await supabase
        .from("app_executions")
        .update({ status: "processing" })
        .eq("id", executionId);
    } catch {
      return;
    }

    const { data: app, error: appError } = await supabase
      .from("micro_apps")
      .select("id, prompt_template")
      .eq("slug", appSlug)
      .single<MicroAppPromptRow>();

    if (appError || !app) {
      throw new Error(appError?.message ?? "Micro-app not found.");
    }

    const prompt = buildPrompt(app.prompt_template, inputs);
    const markdown = await callGemini(prompt);

    try {
      await supabase
        .from("app_executions")
        .update({
          status: "completed",
          result: { markdown },
          error_message: null,
          completed_at: new Date().toISOString(),
        })
        .eq("id", executionId);
    } catch {
      return;
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Generation failed.";

    try {
      await supabase
        .from("app_executions")
        .update({
          status: "error",
          error_message: message,
          completed_at: new Date().toISOString(),
        })
        .eq("id", executionId);
    } catch {
      return;
    }
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as GenerateRequestBody;
    const appSlug = typeof body.appSlug === "string" ? body.appSlug : "";
    const inputs = isInputRecord(body.inputs) ? body.inputs : null;

    if (!appSlug || !inputs) {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    const supabase = await createClient();

    if (!supabase) {
      return NextResponse.json({ error: "Supabase is not configured." }, { status: 503 });
    }

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const { data: app, error: appError } = await supabase
      .from("micro_apps")
      .select("id")
      .eq("slug", appSlug)
      .single<{ id: string }>();

    if (appError || !app) {
      return NextResponse.json({ error: "Micro-app not found." }, { status: 404 });
    }

    const { data: execution, error: insertError } = await supabase
      .from("app_executions")
      .insert({
        user_id: user.id,
        app_id: app.id,
        inputs,
        status: "pending",
      })
      .select("id")
      .single<{ id: string }>();

    if (insertError || !execution) {
      return NextResponse.json(
        { error: insertError?.message ?? "Could not create execution." },
        { status: 500 },
      );
    }

    after(async () => {
      try {
        await processAppRequest(execution.id, appSlug, inputs);
      } catch {
        try {
          const adminSupabase = createAdminSupabase();
          if (!adminSupabase) {
            return;
          }

          await adminSupabase
            .from("app_executions")
            .update({
              status: "error",
              error_message: "Generation failed.",
              completed_at: new Date().toISOString(),
            })
            .eq("id", execution.id);
        } catch {
          return;
        }
      }
    });

    return NextResponse.json({ executionId: execution.id });
  } catch {
    return NextResponse.json({ error: "Unexpected server error." }, { status: 500 });
  }
}
