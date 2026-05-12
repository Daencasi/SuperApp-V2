"use client";

import Link from "next/link";
import { Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { AuthBrand } from "@/components/auth/AuthBrand";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/ToastProvider";
import { useTranslation } from "@/hooks/useTranslation";
import { createClient } from "@/lib/supabase/client";

export function ForgotPasswordForm() {
  const supabase = createClient();
  const { toast } = useToast();
  const { language } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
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

    setIsLoading(true);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email"));
    const origin = window.location.origin;

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${origin}/auth/callback?next=/login`,
    });

    setIsLoading(false);

    if (error) {
      toast({
        title:
          language === "en"
            ? "We could not send the recovery link. Please try again."
            : "No pudimos enviar el enlace de recuperacion. Intenta de nuevo.",
        type: "error",
      });
      return;
    }

    toast({
      title:
        language === "en"
          ? "Recovery link sent. Check your email."
          : "Enlace de recuperacion enviado. Revisa tu email.",
      type: "success",
    });
  };

  return (
    <GlassCard className="mx-auto w-full max-w-md">
      <AuthBrand />
      <form className="space-y-5" onSubmit={handleSubmit}>
        <Input
          label={language === "en" ? "Email" : "Email"}
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder={language === "en" ? "you@example.com" : "tu@email.com"}
          icon={<Mail className="size-5" />}
        />
        <GlowButton type="submit" className="w-full" isLoading={isLoading}>
          {language === "en" ? "Send recovery link" : "Enviar enlace de recuperación"}
        </GlowButton>
      </form>
      <div className="mt-6 text-center">
        <Link
          href="/login"
          className="text-sm font-bold text-accent-blue transition hover:text-white"
        >
          {language === "en" ? "← Back to sign in" : "← Volver a iniciar sesión"}
        </Link>
      </div>
    </GlassCard>
  );
}
