"use client";

import { useRouter } from "next/navigation";
import { LogOut, Sparkles } from "lucide-react";
import { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { useToast } from "@/components/ui/ToastProvider";
import { useTranslation } from "@/hooks/useTranslation";
import { createClient } from "@/lib/supabase/client";

export function WelcomePage({ firstName }: { firstName: string }) {
  const router = useRouter();
  const supabase = createClient();
  const { language } = useTranslation();
  const { toast } = useToast();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSignOut = async () => {
    if (!supabase) {
      toast({
        title:
          language === "en"
            ? "Authentication is not configured."
            : "La autenticacion no esta configurada.",
        type: "error",
      });
      return;
    }

    setIsSigningOut(true);
    const { error } = await supabase.auth.signOut();

    if (error) {
      setIsSigningOut(false);
      toast({
        title:
          language === "en"
            ? "We could not sign you out. Please try again."
            : "No pudimos cerrar sesion. Intenta de nuevo.",
        type: "error",
      });
      return;
    }

    router.replace("/login");
  };

  return (
    <section className="relative flex h-full min-h-0 items-center justify-center overflow-hidden rounded-2xl bg-base-100 px-3 py-3">
      <div className="pointer-events-none absolute -left-24 top-8 size-80 rounded-full bg-primary/24 blur-3xl animate-float" />
      <div className="pointer-events-none absolute bottom-0 right-0 size-96 rounded-full bg-accent-warm/14 blur-3xl animate-float [animation-delay:1.5s]" />
      <div className="pointer-events-none absolute right-1/3 top-1/4 size-72 rounded-full bg-accent-blue/14 blur-3xl animate-float [animation-delay:2.7s]" />
<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.12),transparent_40%)]" />

       <GlassCard className="relative z-10 mx-auto w-full max-w-3xl px-5 py-5 text-center sm:px-7 sm:py-6">
        <div className="mx-auto mb-3 flex size-20 items-center justify-center rounded-full border border-white/10 bg-linear-to-br from-primary/30 via-accent-pink/20 to-accent-warm/20 animate-pulse-glow sm:size-24">
          <div className="flex size-14 items-center justify-center rounded-full bg-linear-to-br from-primary via-accent-pink to-accent-warm shadow-[0_0_40px_rgba(236,72,153,0.35)] sm:size-16">
            <Sparkles className="size-6 text-white" />
          </div>
        </div>

        <div className="mb-3 inline-flex items-center rounded-full border border-accent-pink/30 bg-accent-pink/10 px-3 py-1.5 text-[0.62rem] font-black uppercase tracking-[0.24em] text-accent-pink shadow-[0_0_24px_rgba(236,72,153,0.16)]">
          {language === "en" ? "Coming Soon" : "Proximamente"}
        </div>

        <p className="mb-2 text-sm font-semibold text-base-content/82">
          {language === "en" ? `Hello, ${firstName}` : `Hola, ${firstName}`}
        </p>

        <h1 className="gradient-text mx-auto max-w-2xl text-3xl font-black leading-tight tracking-normal sm:text-4xl">
          {language === "en"
            ? "Welcome to the Micro-Apps Portal!"
            : "Bienvenido al Portal de Micro-Apps"}
        </h1>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-base-content/70 sm:text-base">
          {language === "en"
            ? "We're preparing something incredible for you."
            : "Estamos preparando algo increible para ti."}
        </p>

        <div className="mx-auto my-4 h-px w-44 bg-linear-to-r from-transparent via-accent-blue/70 to-transparent" />

        <p className="text-xs text-base-content/55 sm:text-sm">
          {language === "en"
            ? "We'll notify you when everything is ready."
            : "Te notificaremos cuando todo este listo."}
        </p>

        <GlowButton
          type="button"
          variant="ghost"
          className="mt-4 h-10 px-4 text-xs"
          onClick={handleSignOut}
          isLoading={isSigningOut}
        >
          <LogOut className="size-4" />
          {language === "en" ? "Sign Out" : "Cerrar Sesion"}
        </GlowButton>
      </GlassCard>
    </section>
  );
}
