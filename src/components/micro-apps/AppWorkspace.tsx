"use client";

import { Check, Copy, Loader2, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useToast } from "@/components/ui/ToastProvider";
import { useTranslation } from "@/hooks/useTranslation";
import { createClient } from "@/lib/supabase/client";
import type { ExecutionWithApp, FormFieldSchema } from "@/types/micro-apps";

type AppWorkspaceProps = {
  appId: string;
  currentExecutionId: string | null;
  onSelect?: (executionId: string) => void;
};

function getFieldKey(field: FormFieldSchema, index: number) {
  return field.id || field.name || `field_${index}`;
}

function buildLabelMap(schema: FormFieldSchema[], language: "es" | "en") {
  const labels = new Map<string, string>();

  schema.forEach((field, index) => {
    const key = getFieldKey(field, index);
    const label =
      language === "en"
        ? field.label_en || field.label_es || key
        : field.label_es || field.label_en || key;

    labels.set(key, label);
  });

  labels.set("responseLanguage", language === "en" ? "Response language" : "Idioma de respuesta");
  return labels;
}

function stringifyValue(value: string) {
  return value === "true" ? "Yes" : value === "false" ? "No" : value;
}

export function AppWorkspace({ appId: _appId, currentExecutionId, onSelect }: AppWorkspaceProps) {
  void _appId;
  const { language } = useTranslation();
  const { toast } = useToast();
  const supabase = useMemo(() => createClient(), []);
  const petitionRef = useRef<HTMLDivElement | null>(null);
  const responseRef = useRef<HTMLDivElement | null>(null);
  const [execution, setExecution] = useState<ExecutionWithApp | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!currentExecutionId) {
      queueMicrotask(() => {
        setExecution(null);
        setIsLoading(false);
      });
      return;
    }

    let isMounted = true;
    queueMicrotask(() => {
      if (isMounted) {
        setIsLoading(true);
      }
    });

    async function loadExecution() {
      if (!supabase) {
        if (isMounted) {
          setExecution(null);
          setIsLoading(false);
        }
        return;
      }

      const { data } = await supabase
        .from("app_executions")
        .select("id, user_id, app_id, inputs, status, result, error_message, created_at, completed_at, micro_apps(form_schema)")
        .eq("id", currentExecutionId)
        .single();

      if (isMounted) {
        setExecution(data as ExecutionWithApp | null);
        setIsLoading(false);
      }
    }

    void loadExecution();

    if (!supabase) {
      return () => {
        isMounted = false;
      };
    }

    const channel = supabase
      .channel(`app-execution-${currentExecutionId}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "app_executions",
          filter: `id=eq.${currentExecutionId}`,
        },
        () => {
          void loadExecution();
        },
      )
      .subscribe();

    return () => {
      isMounted = false;
      void supabase.removeChannel(channel);
    };
  }, [currentExecutionId, supabase]);

  const labelMap = useMemo(
    () => buildLabelMap(execution?.micro_apps?.form_schema ?? [], language),
    [execution?.micro_apps?.form_schema, language],
  );

  const markdown = execution?.result?.markdown ?? "";

  const copyValue = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      toast({
        title: language === "en" ? "Copied to clipboard." : "Copiado al portapapeles.",
        type: "success",
      });
    } catch {
      toast({
        title:
          language === "en"
            ? "We could not copy that content."
            : "No pudimos copiar ese contenido.",
        type: "error",
      });
    }
  };

  const handleCopyMarkdown = async () => {
    await copyValue(markdown || petitionRef.current?.innerText || "");
  };

  if (!currentExecutionId) {
    return (
      <section className="flex h-full min-h-100 items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
        <div className="max-w-md">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/55">
            <Loader2 className="size-6" />
          </div>
          <h2 className="text-xl font-black text-white">
            {language === "en" ? "Ready and waiting for your prompt" : "Listo y esperando tu prompt"}
          </h2>
          <p className="mt-2 text-sm leading-6 text-white/55">
            {language === "en"
              ? "Use the form to start a new execution or open an item from your history."
              : "Usa el formulario para iniciar una ejecucion o abre un elemento de tu historial."}
          </p>
        </div>
      </section>
    );
  }

  if (isLoading || !execution) {
    return (
      <section className="h-full min-h-100 rounded-2xl border border-white/10 bg-white/5 p-8">
        <div className="h-6 w-48 animate-pulse rounded-full bg-white/10" />
        <div className="mt-6 space-y-3">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="h-4 animate-pulse rounded-full bg-white/10" />
          ))}
        </div>
      </section>
    );
  }

  const isBusy = execution.status === "pending" || execution.status === "processing";

  return (
    <section className="flex h-full min-h-0 flex-col gap-0 overflow-y-auto md:overflow-hidden">
      {/* SECCIÓN OCULTA (Datos enviados) */}
      <div className="hidden shrink-0 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div ref={petitionRef} className="grid gap-3 sm:grid-cols-2">
          {Object.entries(execution.inputs).map(([key, value]) => (
            <div key={key} className="rounded-xl border border-white/10 bg-black/15 p-3">
              <p className="mb-1 text-xs font-bold uppercase tracking-normal text-white/40">
                {labelMap.get(key) ?? key}
              </p>
              <div className="text-sm font-semibold text-white/85">
                {value === "true" ? (
                  <Check className="size-5 text-green-500" />
                ) : value === "false" ? (
                  <X className="size-5 text-red-500" />
                ) : (
                  stringifyValue(value)
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-hidden rounded-2xl">
        {isBusy ? (
          <div className="relative h-full min-h-100 overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-12">
            <div className="absolute left-1/2 top-10 size-32 -translate-x-1/2 rounded-full bg-primary/25 blur-3xl" />
            <div className="relative mx-auto mb-8 flex w-fit items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-white/70">
              <Loader2 className="size-5 animate-spin text-accent-blue" />
              {language === "en" ? "Generating your content..." : "Generando tu contenido..."}
            </div>
            <div className="space-y-5">
              <div className="h-8 w-2/3 animate-pulse rounded-full bg-white/10" />
              <div className="h-4 w-full animate-pulse rounded-full bg-white/10" />
              <div className="h-4 w-11/12 animate-pulse rounded-full bg-white/10" />
              <div className="h-4 w-10/12 animate-pulse rounded-full bg-white/10" />
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {[0, 1, 2].map((item) => (
                  <div key={item} className="h-24 animate-pulse rounded-xl bg-white/10" />
                ))}
              </div>
            </div>
          </div>
        ) : execution.status === "error" ? (
          <div className="rounded-2xl border border-red-400/20 bg-red-950/30 p-8 text-red-100">
            <h3 className="text-lg font-black">{language === "en" ? "Generation error" : "Error de generacion"}</h3>
            <p className="mt-2 text-sm text-red-100/75">
              {execution.error_message || (language === "en" ? "The request could not be completed." : "La solicitud no pudo completarse.")}
            </p>
          </div>
        ) : (
          /* Contenedor relativo para que el botón de copiar se posicione correctamente */
          <div ref={responseRef} className="relative h-full overflow-y-auto rounded-2xl bg-gray-50 p-6 text-gray-900">
            {/* BOTÓN COPIAR */}
            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="absolute right-4 top-4 z-10 flex size-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 shadow-sm transition hover:bg-gray-100 hover:text-gray-900"
              title={language === "en" ? "Copy response" : "Copiar respuesta"}
            >
              <Copy className="size-4" />
            </button>
            <div className="prose prose-gray max-w-none">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {markdown || (language === "en" ? "No response content." : "No hay contenido de respuesta.")}
              </ReactMarkdown>
            </div>
          </div>
        )}
      </div>
      {onSelect ? (
        <button type="button" onClick={() => onSelect(execution.id)} className="sr-only">
          {language === "en" ? "Select execution" : "Seleccionar ejecucion"}
        </button>
      ) : null}
    </section>
  );
}
