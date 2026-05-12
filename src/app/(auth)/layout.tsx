import type { ReactNode } from "react";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-base-100 px-4 py-20">
      <div className="pointer-events-none absolute -left-28 top-10 size-80 rounded-full bg-primary/25 blur-3xl animate-float" />
      <div className="pointer-events-none absolute bottom-0 right-0 size-96 rounded-full bg-accent-pink/18 blur-3xl animate-float [animation-delay:1.8s]" />
      <div className="pointer-events-none absolute right-1/4 top-1/4 size-72 rounded-full bg-accent-blue/12 blur-3xl animate-float [animation-delay:3s]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.14),transparent_38%)]" />
       <LanguageSwitcher className="fixed right-4 top-4 z-50" />
      <section className="relative z-10 w-full animate-fade-in">{children}</section>
    </main>
  );
}
