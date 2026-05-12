"use client";

import { Sparkles } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";

export function AuthBrand() {
  const { language } = useTranslation();

  return (
    <div className="mb-8 text-center">
      <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl bg-linear-to-br from-primary via-accent-pink to-accent-warm shadow-[0_0_42px_rgba(236,72,153,0.38)]">
        <Sparkles className="size-7 text-white" />
      </div>
      <h1 className="gradient-text text-3xl font-black tracking-normal sm:text-4xl">
        {language === "en" ? "Micro-Apps Portal" : "Micro-Apps Portal"}
      </h1>
      <p className="mt-3 text-sm text-base-content/62">
        {language === "en"
          ? "Your micro applications portal"
          : "Tu portal de micro aplicaciones"}
      </p>
      <div className="mx-auto mt-6 h-px w-40 bg-linear-to-r from-transparent via-accent-pink/70 to-transparent" />
    </div>
  );
}
