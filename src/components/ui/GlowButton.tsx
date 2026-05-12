import type { ButtonHTMLAttributes } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type GlowButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
  isLoading?: boolean;
};

export function GlowButton({
  className,
  children,
  variant = "primary",
  isLoading = false,
  disabled,
  ...props
}: GlowButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold transition duration-300 focus:outline-none focus:ring-2 focus:ring-accent-blue/60 disabled:cursor-not-allowed disabled:opacity-60",
        variant === "primary" &&
          "bg-linear-to-r from-primary via-accent-pink to-accent-warm text-primary-content shadow-[0_16px_44px_rgba(124,58,237,0.28)] hover:shadow-[0_0_34px_rgba(236,72,153,0.38)]",
        variant === "ghost" &&
          "glass-panel text-base-content hover:border-accent-blue/45 hover:text-white hover:shadow-[0_0_28px_rgba(56,189,248,0.18)]",
        className,
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? <Loader2 className="size-4 animate-spin" /> : null}
      {children}
    </button>
  );
}
