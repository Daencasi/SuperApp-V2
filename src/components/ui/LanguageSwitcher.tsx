"use client";

import { Languages } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { language, setLanguage } = useTranslation();

  return (
    <button
      type="button"
      onClick={() => setLanguage(language === "en" ? "es" : "en")}
      className={cn(
        "glass-panel flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-base-content transition duration-300 hover:border-accent-blue/50 hover:shadow-[0_0_24px_rgba(56,189,248,0.22)]",
        className,
      )}
      aria-label={
        language === "en" ? "Change language" : "Cambiar idioma"
      }
    >
      <Languages className="size-4 text-accent-blue" />
      <span>{language === "en" ? "EN / ES" : "ES / EN"}</span>
    </button>
  );
}
