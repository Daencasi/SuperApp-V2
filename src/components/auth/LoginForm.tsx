"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock, Mail } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { AuthBrand } from "@/components/auth/AuthBrand";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/ToastProvider";
import { useTranslation } from "@/hooks/useTranslation";
import { createClient } from "@/lib/supabase/client";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabase = createClient();
  const { toast } = useToast();
  const { language } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (searchParams.get("verified") === "true") {
      toast({
        title:
          language === "en"
            ? "Email Confirmed! Your account has been verified."
            : "¡Email Confirmado! Tu cuenta ha sido verificada.",
        type: "success",
      });
    }
  }, [language, searchParams, toast]);

  useEffect(() => {
    if (!supabase) {
      return;
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        router.replace("/");
      }
    });

    return () => subscription.unsubscribe();
  }, [router, supabase]);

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
    const password = String(formData.get("password"));

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setIsLoading(false);

    if (error) {
      toast({
        title:
          language === "en"
            ? "We could not sign you in. Check your credentials."
            : "No pudimos iniciar sesion. Revisa tus credenciales.",
        type: "error",
      });
      return;
    }

    router.replace("/");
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
        <Input
          label={language === "en" ? "Password" : "Contraseña"}
          name="password"
          type="password"
          autoComplete="current-password"
          required
          placeholder={language === "en" ? "Enter your password" : "Ingresa tu contraseña"}
          icon={<Lock className="size-5" />}
        />
        <div className="flex justify-end">
          <Link
            href="/forgot-password"
            className="text-sm font-semibold text-accent-blue transition hover:text-white"
          >
            {language === "en" ? "Forgot your password?" : "¿Olvidaste tu contraseña?"}
          </Link>
        </div>
        <GlowButton type="submit" className="w-full" isLoading={isLoading}>
          {language === "en" ? "Sign In" : "Iniciar Sesión"}
        </GlowButton>
      </form>
      <p className="mt-6 text-center text-sm text-base-content/62">
        {language === "en" ? "Don't have an account?" : "¿No tienes cuenta?"}{" "}
        <Link
          href="/signup"
          className="font-bold text-accent-blue transition hover:text-white"
        >
          {language === "en" ? "Sign up" : "Regístrate"}
        </Link>
      </p>
    </GlassCard>
  );
}
