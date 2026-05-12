"use client";

import * as LucideIcons from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { AppWorkspace } from "@/components/micro-apps/AppWorkspace";
import { AutofillBadges } from "@/components/micro-apps/AutofillBadges";
import { DynamicForm } from "@/components/micro-apps/DynamicForm";
import { useToast } from "@/components/ui/ToastProvider";
import { useTranslation } from "@/hooks/useTranslation";
import { createClient } from "@/lib/supabase/client";
import type { MicroApp } from "@/types/micro-apps";

type MicroAppRunnerProps = {
  appSlug: string;
};

type GenerateResponse = {
  executionId?: string;
  error?: string;
};

function scrollWorkspaceIntoView(element: HTMLDivElement | null) {
  if (typeof window !== "undefined" && window.innerWidth < 768) {
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function RunnerIcon({ name }: { name: string }) {
  const icons = LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>;
  const Icon = icons[name] ?? icons.Sparkles;

  return Icon ? <Icon className="size-5" /> : null;
}

export function MicroAppRunner({ appSlug }: MicroAppRunnerProps) {
  const { language } = useTranslation();
  const { toast } = useToast();
  const supabase = useMemo(() => createClient(), []);
  const workspaceRef = useRef<HTMLDivElement | null>(null);
  const [app, setApp] = useState<MicroApp | null>(null);
  const [selectedValues, setSelectedValues] = useState<Record<string, string>>({});
  const [currentExecutionId, setCurrentExecutionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let isMounted = true;
    queueMicrotask(() => {
      if (isMounted) {
        setIsLoading(true);
      }
    });

    async function loadApp() {
      if (!supabase) {
        if (isMounted) {
          setApp(null);
          setIsLoading(false);
        }
        return;
      }

      const { data, error } = await supabase
        .from("micro_apps")
        .select("id, slug, name_es, name_en, description_es, description_en, icon, form_schema, autofill_presets, prompt_template, created_at")
        .eq("slug", appSlug)
        .single();

      if (!isMounted) {
        return;
      }

      if (error || !data) {
        setApp(null);
        toast({
          title:
            language === "en"
              ? "We could not load this micro-app."
              : "No pudimos cargar esta micro-app.",
          type: "error",
        });
      } else {
        setApp(data as MicroApp);
      }

      setIsLoading(false);
    }

    void loadApp();

    return () => {
      isMounted = false;
    };
  }, [appSlug, language, supabase, toast]);

  const handleSubmit = async (values: Record<string, string>) => {
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ appSlug, inputs: values }),
      });
      const payload = (await response.json()) as GenerateResponse;

      if (!response.ok || !payload.executionId) {
        throw new Error(payload.error ?? "Generation failed.");
      }

      setCurrentExecutionId(payload.executionId);
      scrollWorkspaceIntoView(workspaceRef.current);
      toast({
        title:
          language === "en"
            ? "Your generation has started."
            : "Tu generacion ha comenzado.",
        type: "success",
      });
    } catch {
      toast({
        title:
          language === "en"
            ? "We could not start the generation."
            : "No pudimos iniciar la generacion.",
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleHistorySelect = (executionId: string) => {
    setCurrentExecutionId(executionId);
    scrollWorkspaceIntoView(workspaceRef.current);
  };

  if (isLoading) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-2xl border border-white/10 bg-white/5">
        <div className="size-10 animate-spin rounded-full border-2 border-white/10 border-t-accent-blue" />
      </div>
    );
  }

  if (!app) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
        <div>
          <h1 className="text-2xl font-black text-white">
            {language === "en" ? "Micro-app not found" : "Micro-app no encontrada"}
          </h1>
          <p className="mt-2 text-sm text-white/55">
            {language === "en"
              ? "Check the URL or choose another app from the sidebar."
              : "Revisa la URL o elige otra app desde el sidebar."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col gap-4 overflow-y-auto p-6 pb-4 md:flex-row md:gap-6 md:overflow-hidden lg:gap-8">
      <aside className="flex h-auto w-full shrink-0 flex-col rounded-2xl border border-white/10 bg-white/5 p-4 md:h-full md:max-w-80">
        <div className="mb-5 flex items-start gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white">
            <RunnerIcon name={app.icon} />
          </div>
          <div>
            <h1 className="text-xl font-black leading-tight text-white">
              {language === "en" ? app.name_en : app.name_es}
            </h1>
            <p className="mt-1 text-sm leading-5 text-white/55">
              {language === "en" ? app.description_en || app.description_es : app.description_es || app.description_en}
            </p>
          </div>
        </div>

        {/* El formulario ahora ocupa todo el espacio de la barra lateral sin pestañas */}
        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="flex h-full min-h-0 flex-col gap-4">
            <AutofillBadges presets={app.autofill_presets} onSelect={setSelectedValues} />
            <DynamicForm
              schema={app.form_schema}
              initialValues={selectedValues}
              isSubmitting={isSubmitting}
              onSubmit={handleSubmit}
            />
          </div>
        </div>
      </aside>

      <main ref={workspaceRef} className="relative mb-10 flex h-auto min-h-100 shrink-0 flex-1 flex-col md:mb-0 md:h-full md:min-h-0 md:overflow-hidden">
        <AppWorkspace appId={app.id} currentExecutionId={currentExecutionId} onSelect={handleHistorySelect} />
      </main>
    </div>
  );
}
