import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  icon?: ReactNode;
  label: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, icon, label, id, ...props }, ref) => {
    const inputId = id ?? props.name;

    return (
      <label className="block space-y-2" htmlFor={inputId}>
        <span className="text-sm font-medium text-base-content/78">{label}</span>
        <span className="group flex h-12 items-center gap-3 rounded-xl border border-white/10 bg-base-200/45 px-4 text-base-content transition duration-300 focus-within:border-accent-blue/60 focus-within:shadow-[0_0_24px_rgba(56,189,248,0.16)]">
          {icon ? (
            <span className="text-base-content/45 transition group-focus-within:text-accent-blue">
              {icon}
            </span>
          ) : null}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              "h-full w-full bg-transparent text-sm text-base-content outline-none placeholder:text-base-content/35",
              className,
            )}
            {...props}
          />
        </span>
      </label>
    );
  },
);

Input.displayName = "Input";
