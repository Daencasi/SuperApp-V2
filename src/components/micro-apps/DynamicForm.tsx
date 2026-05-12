"use client";

import { Send, ToggleLeft, ToggleRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { GlowButton } from "@/components/ui/GlowButton";
import { useTranslation } from "@/hooks/useTranslation";
import { cn } from "@/lib/utils";
import type { FormFieldSchema } from "@/types/micro-apps";

type DynamicFormProps = {
  schema: FormFieldSchema[];
  initialValues: Record<string, string>;
  isSubmitting: boolean;
  onSubmit: (values: Record<string, string>) => Promise<void>;
};

function getFieldKey(field: FormFieldSchema, index: number) {
  const fieldId = field.id || field.name;

  return fieldId || `field_${index}`;
}

function getFieldLabel(field: FormFieldSchema, language: "es" | "en", fallback: string) {
  return language === "en" ? field.label_en || field.label_es || fallback : field.label_es || field.label_en || fallback;
}

function getFieldPlaceholder(field: FormFieldSchema, language: "es" | "en") {
  return language === "en"
    ? field.placeholder_en || field.placeholder_es || ""
    : field.placeholder_es || field.placeholder_en || "";
}

function getInitialValues(schema: FormFieldSchema[]) {
  const values: Record<string, string> = {
    responseLanguage: "Español",
  };

  schema.forEach((field, index) => {
    const key = getFieldKey(field, index);

    if (field.defaultValue !== undefined && field.defaultValue !== null) {
      values[key] = field.defaultValue;
      return;
    }

    if (field.type === "toggle") {
      values[key] = "false";
      return;
    }

    if (field.type === "select") {
      values[key] = field.options_es?.[0] ?? field.options?.[0]?.value ?? field.options?.[0]?.label_es ?? "";
    }
  });

  return values;
}

export function DynamicForm({ schema, initialValues, isSubmitting, onSubmit }: DynamicFormProps) {
  const { language } = useTranslation();
  const defaults = useMemo(() => getInitialValues(schema), [schema]);
  const [values, setValues] = useState<Record<string, string>>(defaults);

  useEffect(() => {
    queueMicrotask(() => {
      setValues((current) => ({ ...defaults, ...current }));
    });
  }, [defaults]);

  useEffect(() => {
    queueMicrotask(() => {
      setValues((prev) => ({ ...prev, ...initialValues }));
    });
  }, [initialValues]);

  const handleChange = (key: string, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col gap-4">
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto pr-1">
        {schema.map((field, index) => {
          const key = getFieldKey(field, index);
          const label = getFieldLabel(field, language, key);
          const placeholder = getFieldPlaceholder(field, language);
          const value = values[key] ?? "";

          if (field.type === "textarea") {
            return (
              <label key={key} className="space-y-2">
                <span className="text-sm font-semibold text-white/75">{label}</span>
                <textarea
                  value={value}
                  onChange={(event) => handleChange(key, event.target.value)}
                  placeholder={placeholder}
                  rows={field.rows ?? 5}
                  required={field.required}
                  className="min-h-32 w-full resize-y rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-primary"
                />
              </label>
            );
          }

          if (field.type === "select") {
            const spanishOptions =
              field.options_es ?? field.options?.map((option) => option.value ?? option.label_es ?? "") ?? [];
            const englishOptions =
              field.options_en ??
              field.options?.map((option) => option.label_en ?? option.value ?? option.label_es ?? "") ??
              spanishOptions;

            return (
              <label key={key} className="space-y-2">
                <span className="text-sm font-semibold text-white/75">{label}</span>
                <select
                  value={value}
                  onChange={(event) => handleChange(key, event.target.value)}
                  required={field.required}
                  className="h-12 w-full rounded-xl border border-white/10 bg-base-200 px-4 text-sm text-white outline-none transition focus:border-primary"
                >
                  {spanishOptions.map((option, optionIndex) => (
                    <option key={`${key}-${option}`} value={option}>
                      {language === "en" ? englishOptions[optionIndex] ?? option : option}
                    </option>
                  ))}
                </select>
              </label>
            );
          }

          if (field.type === "toggle") {
            const enabled = value === "true";

            return (
              <button
                key={key}
                type="button"
                onClick={() => handleChange(key, enabled ? "false" : "true")}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-white transition hover:border-primary/70"
              >
                <span className="font-semibold text-white/75">{label}</span>
                <span className={cn("flex items-center gap-2", enabled ? "text-green-300" : "text-white/45")}>
                  {enabled ? <ToggleRight className="size-7" /> : <ToggleLeft className="size-7" />}
                  {enabled ? (language === "en" ? "On" : "Activo") : language === "en" ? "Off" : "Inactivo"}
                </span>
              </button>
            );
          }

          return (
            <label key={key} className="space-y-2">
              <span className="text-sm font-semibold text-white/75">{label}</span>
              <input
                value={value}
                onChange={(event) => handleChange(key, event.target.value)}
                placeholder={placeholder}
                required={field.required}
                className="h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-primary"
              />
            </label>
          );
        })}

        <div className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-3">
          <p className="text-sm font-semibold text-white/75">
            {language === "en" ? "Response language" : "Idioma de respuesta"}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {["Español", "English"].map((option) => {
              const selected = values.responseLanguage === option;

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleChange("responseLanguage", option)}
                  className={cn(
                    "h-10 rounded-lg border text-sm font-semibold transition",
                    selected
                      ? "border-primary bg-primary/20 text-white"
                      : "border-white/10 bg-white/5 text-white/60 hover:text-white",
                  )}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <GlowButton type="submit" isLoading={isSubmitting} className="w-full shrink-0">
        <Send className="size-4" />
        {language === "en" ? "Generate" : "Generar"}
      </GlowButton>
    </form>
  );
}
