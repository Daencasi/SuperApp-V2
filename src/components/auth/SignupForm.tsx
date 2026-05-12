"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Mail, User } from "lucide-react";
import { useState, type FormEvent } from "react";
import { AuthBrand } from "@/components/auth/AuthBrand";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/ToastProvider";
import { useTranslation } from "@/hooks/useTranslation";
import { createClient } from "@/lib/supabase/client";

export function SignupForm() {
  const router = useRouter();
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
    const firstName = String(formData.get("first_name"));
    const lastName = String(formData.get("last_name"));
    const email = String(formData.get("email"));
    const password = String(formData.get("password"));
    const origin = window.location.origin;

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${origin}/login?verified=true`,
        data: {
          first_name: firstName,
          last_name: lastName,
        },
      },
    });

    setIsLoading(false);

    if (error) {
      toast({
        title:
          language === "en"
            ? "We could not create your account. Please try again."
            : "No pudimos crear tu cuenta. Intenta de nuevo.",
        type: "error",
      });
      return;
    }

    toast({
      title:
        language === "en"
          ? "Account created. Check your email to verify it."
          : "Cuenta creada. Revisa tu email para verificarla.",
      type: "success",
    });
    router.replace("/login");
  };

  return (
    <GlassCard className="mx-auto w-full max-w-lg">
      <AuthBrand />
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label={language === "en" ? "First Name" : "Nombre"}
            name="first_name"
            autoComplete="given-name"
            required
            placeholder={language === "en" ? "First name" : "Nombre"}
            icon={<User className="size-5" />}
          />
          <Input
            label={language === "en" ? "Last Name" : "Apellido"}
            name="last_name"
            autoComplete="family-name"
            required
            placeholder={language === "en" ? "Last name" : "Apellido"}
            icon={<User className="size-5" />}
          />
        </div>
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
          autoComplete="new-password"
          required
          minLength={6}
          placeholder={language === "en" ? "Create a password" : "Crea una contraseña"}
          icon={<Lock className="size-5" />}
        />
        <GlowButton type="submit" className="w-full" isLoading={isLoading}>
          {language === "en" ? "Create Account" : "Crear Cuenta"}
        </GlowButton>
      </form>
      <p className="mt-6 text-center text-sm text-base-content/62">
        {language === "en" ? "Already have an account?" : "¿Ya tienes cuenta?"}{" "}
        <Link
          href="/login"
          className="font-bold text-accent-blue transition hover:text-white"
        >
          {language === "en" ? "Sign in" : "Inicia sesión"}
        </Link>
      </p>
    </GlassCard>
  );
}
