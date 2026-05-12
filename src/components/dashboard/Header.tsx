"use client";

import { LogOut, Menu, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useToast } from "@/components/ui/ToastProvider";
import { useTranslation } from "@/hooks/useTranslation";
import { createClient } from "@/lib/supabase/client";

export function Header() {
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
    <header className="relative flex h-16 shrink-0 items-center justify-between border-b border-white/10 bg-base-100/85 px-4 backdrop-blur-xl">
      <Link href="/" className="flex items-center gap-3 md:hidden">
        <span className="flex size-9 items-center justify-center rounded-xl bg-linear-to-br from-primary via-accent-pink to-accent-warm text-white">
          <Sparkles className="size-4" />
        </span>
        <span className="text-sm font-black text-white">
          {language === "en" ? "Micro-Apps" : "Micro-Apps"}
        </span>
      </Link>

      <div className="hidden items-center gap-2 text-sm font-semibold text-white/55 md:flex">
        <Menu className="size-4" />
        {language === "en" ? "Workspace" : "Workspace"}
      </div>

      <div className="flex items-center gap-3">
        <LanguageSwitcher />
        <button
          type="button"
          onClick={handleSignOut}
          disabled={isSigningOut}
          className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 text-xs font-bold text-white/70 transition hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          <LogOut className="size-4" />
          <span className="hidden sm:inline">
            {language === "en" ? "Sign Out" : "Cerrar Sesion"}
          </span>
        </button>
      </div>
    </header>
  );
}
