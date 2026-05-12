"use client";

import { Clock3, FileText } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import type { AppExecution } from "@/types/micro-apps";

type AppHistoryProps = {
  appId: string;
  selectedExecutionId: string | null;
  onSelect: (executionId: string) => void;
};

function extractSummary(inputs: Record<string, string>) {
  const priorityKeys = ["topic", "query", "prompt", "title", "subject", "tema", "consulta", "titulo", "asunto"];

  for (const key of priorityKeys) {
    const value = inputs[key];

    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }

  const longest = Object.values(inputs)
    .filter((value) => typeof value === "string" && value.trim() && value !== "true" && value !== "false")
    .sort((first, second) => second.length - first.length)[0];

  return longest?.trim() ?? "";
}

export function AppHistory({ appId, selectedExecutionId, onSelect }: AppHistoryProps) {
  const { language } = useTranslation();
  const supabase = createClient();
  const [executions, setExecutions] = useState<AppExecution[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadHistory() {
      setIsLoading(true);

      if (!supabase) {
        if (isMounted) {
          setExecutions([]);
          setIsLoading(false);
        }
        return;
      }

      const { data } = await supabase
        .from("app_executions")
        .select("id, user_id, app_id, inputs, status, result, error_message, created_at, completed_at")
        .eq("app_id", appId)
        .order("created_at", { ascending: false })
        .limit(30);

      if (isMounted) {
        setExecutions((data ?? []) as AppExecution[]);
        setIsLoading(false);
      }
    }

    void loadHistory();

    return () => {
      isMounted = false;
    };
  }, [appId, supabase]);

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="h-20 animate-pulse rounded-xl border border-white/10 bg-white/5" />
        ))}
      </div>
    );
  }

  if (executions.length === 0) {
    return (
      <div className="rounded-xl border border-white/10 bg-white/5 p-5 text-center text-sm text-white/55">
        {language === "en" ? "No history yet." : "Aun no hay historial."}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {executions.map((execution) => {
        const summary = extractSummary(execution.inputs);

        return (
          <button
            key={execution.id}
            type="button"
            onClick={() => onSelect(execution.id)}
            className={cn(
              "w-full rounded-xl border p-3 text-left transition hover:border-primary/60",
              selectedExecutionId === execution.id
                ? "border-primary bg-primary/15 text-white"
                : "border-white/10 bg-white/5 text-white/75",
            )}
          >
            <div className="mb-2 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-white/45">
                <Clock3 className="size-3.5" />
                {new Intl.DateTimeFormat(language === "en" ? "en-US" : "es-MX", {
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                }).format(new Date(execution.created_at))}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-normal text-white/50">
                {execution.status === "completed"
                  ? language === "en"
                    ? "Done"
                    : "Listo"
                  : execution.status === "error"
                    ? language === "en"
                      ? "Error"
                      : "Error"
                    : language === "en"
                      ? "Working"
                      : "Procesando"}
              </span>
            </div>
            <p className="line-clamp-2 text-sm font-semibold leading-5" title={summary}>
              {summary || (language === "en" ? "No details provided" : "Sin detalles")}
            </p>
            <div className="mt-2 flex items-center gap-1 text-xs text-white/40">
              <FileText className="size-3.5" />
              {language === "en" ? "Open execution" : "Abrir ejecucion"}
            </div>
          </button>
        );
      })}
    </div>
  );
}
