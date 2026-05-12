"use client";

import * as LucideIcons from "lucide-react";
import { LayoutDashboard, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

type SidebarApp = {
  id: string;
  slug: string;
  name_es: string;
  name_en: string;
  icon: string;
};

type SidebarAppRow = Partial<Record<keyof SidebarApp, string | null>>;

function isSidebarApp(app: SidebarAppRow | null | undefined): app is SidebarApp {
  return Boolean(app?.id && app.slug && app.name_es && app.name_en);
}

function DynamicIcon({ name }: { name: string }) {
  const icons = LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>;
  const Icon = icons[name] ?? Sparkles;

  return <Icon className="size-4" />;
}

export function Sidebar() {
  const pathname = usePathname();
  const { language } = useTranslation();
  const supabase = useMemo(() => createClient(), []);
  const [apps, setApps] = useState<SidebarApp[]>([]);

  useEffect(() => {
    let isMounted = true;

    async function loadApps() {
      if (!supabase) {
        if (isMounted) {
          setApps([]);
        }
        return;
      }

      const { data, error } = await supabase
        .from("micro_apps")
        .select("id, slug, name_es, name_en, icon")
        .order("created_at", { ascending: true });

      console.log("[Sidebar] micro_apps", { data, error });

      if (isMounted) {
        setApps((data ?? []).filter(isSidebarApp).map((app) => ({ ...app, icon: app.icon || "Sparkles" })));
      }
    }

    void loadApps();

    return () => {
      isMounted = false;
    };
  }, [supabase]);

  return (
    <aside className="hidden h-full w-72 shrink-0 border-r border-white/10 bg-white/5 p-4 md:flex md:flex-col">
      <Link href="/" className="mb-6 flex items-center gap-3 px-2">
        <span className="flex size-10 items-center justify-center rounded-xl bg-linear-to-br from-primary via-accent-pink to-accent-warm text-white shadow-[0_0_28px_rgba(236,72,153,0.28)]">
          <Sparkles className="size-5" />
        </span>
        <span>
          <span className="block text-sm font-black text-white">
            {language === "en" ? "Micro-Apps" : "Micro-Apps"}
          </span>
          <span className="block text-xs text-white/45">
            {language === "en" ? "AI Portal" : "Portal IA"}
          </span>
        </span>
      </Link>

      <nav className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto">
        <div className="space-y-2">
          <p className="px-2 text-xs font-bold uppercase tracking-normal text-white/35">
            {language === "en" ? "Main" : "Principal"}
          </p>
          <Link
            href="/"
            className={cn(
              "flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition",
              pathname === "/"
                ? "bg-primary/10 text-white"
                : "text-white/60 hover:bg-white/5 hover:text-white",
            )}
          >
            <LayoutDashboard className="size-4" />
            {language === "en" ? "Dashboard" : "Dashboard"}
          </Link>
        </div>

        <div className="space-y-2">
          <p className="px-2 text-xs font-bold uppercase tracking-normal text-white/35">
            {language === "en" ? "Micro Apps" : "Micro Apps"}
          </p>
          {apps.length === 0 ? (
            <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-4 text-xs leading-5 text-white/45">
              {language === "en"
                ? "No micro-apps are available yet."
                : "Aun no hay micro-apps disponibles."}
            </div>
          ) : (
            apps.map((app) => {
              const href = `/apps/${app.slug}`;
              const active = pathname === href;

              return (
                <Link
                  key={app.id}
                  href={href}
                  className={cn(
                    "flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition",
                    active
                      ? "bg-primary/10 text-white"
                      : "text-white/60 hover:bg-white/5 hover:text-white",
                  )}
                >
                  <DynamicIcon name={app.icon} />
                  <span className="line-clamp-2">
                    {language === "en" ? app.name_en : app.name_es}
                  </span>
                </Link>
              );
            })
          )}
        </div>
      </nav>
    </aside>
  );
}
