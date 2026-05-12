"use client";

import { WandSparkles } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { cn } from "@/lib/utils";
import type { AutofillPreset } from "@/types/micro-apps";

type AutofillBadgesProps = {
  presets: AutofillPreset[] | null | undefined;
  onSelect: (values: Record<string, string>) => void;
};

function normalizePresetValues(values: AutofillPreset["values"]) {
  return Object.fromEntries(
    Object.entries(values ?? {}).map(([key, value]) => [key, value === null ? "" : String(value)]),
  );
}

export function AutofillBadges({ presets, onSelect }: AutofillBadgesProps) {
  const { language } = useTranslation();
  const [activeId, setActiveId] = useState<string | null>(null);
  const safePresets = presets ?? [];

  if (safePresets.length === 0) {
    return null;
  }

  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-3">
      <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-normal text-white/45">
        <WandSparkles className="size-4" />
        {language === "en" ? "Autofill" : "Autorrelleno"}
      </div>
      <div className="flex flex-wrap gap-2">
        {safePresets.map((preset, index) => {
          const id = preset.id ?? `preset-${index}`;
          const label =
            language === "en"
              ? preset.label_en || preset.label_es || `Preset ${index + 1}`
              : preset.label_es || preset.label_en || `Ejemplo ${index + 1}`;

          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                setActiveId(id);
                onSelect(normalizePresetValues(preset.values));
              }}
              className={cn(
                "relative overflow-hidden rounded-full border px-3 py-1.5 text-xs font-semibold transition before:absolute before:inset-0 before:scale-0 before:rounded-full before:bg-white/14 before:opacity-0 before:transition before:duration-300 hover:before:scale-100 hover:before:opacity-100",
                activeId === id
                  ? "border-primary bg-primary/20 text-white"
                  : "border-white/10 bg-white/5 text-white/70 hover:border-primary/60 hover:text-white",
              )}
            >
              <span className="relative z-10">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
