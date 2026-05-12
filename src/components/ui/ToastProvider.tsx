"use client";

import {
  CheckCircle2,
  XCircle,
  X,
} from "lucide-react";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/hooks/useTranslation";

type ToastType = "success" | "error";

type ToastInput = {
  title: string;
  type: ToastType;
};

type ToastItem = ToastInput & {
  id: string;
};

type ToastContextValue = {
  toast: (input: ToastInput) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const { language } = useTranslation();

  const removeToast = useCallback((id: string) => {
    setToasts((current) => current.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback((input: ToastInput) => {
    const id = crypto.randomUUID();
    setToasts((current) => [...current, { ...input, id }]);
    window.setTimeout(() => removeToast(id), 4200);
  }, [removeToast]);

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed bottom-6 right-6 z-50 flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-3">
        {toasts.map((item) => {
          const Icon = item.type === "success" ? CheckCircle2 : XCircle;

          return (
            <div
              key={item.id}
              className={cn(
                "glass-panel flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-white animate-fade-in",
                item.type === "success" ? "bg-green-950/70" : "bg-red-950/70",
              )}
            >
              <span
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-full",
                  item.type === "success"
                    ? "bg-green-400/18 text-green-200"
                    : "bg-red-400/18 text-red-200",
                )}
              >
                <Icon className="size-5" />
              </span>
              <p className="flex-1 leading-5">{item.title}</p>
              <button
                type="button"
                onClick={() => removeToast(item.id)}
                className="rounded-full p-1 text-white/50 transition hover:bg-white/10 hover:text-white"
                aria-label={
                  language === "en" ? "Dismiss notification" : "Cerrar notificacion"
                }
              >
                <X className="size-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }

  return context;
}
