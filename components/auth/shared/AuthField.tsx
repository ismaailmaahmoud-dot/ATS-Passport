import type { InputHTMLAttributes, ReactNode } from "react";

type AuthFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  icon: ReactNode;
  rightLabel?: ReactNode;
  endIcon?: ReactNode;
  error?: string;
};

export function AuthField({
  label,
  icon,
  rightLabel,
  endIcon,
  error,
  id,
  ...inputProps
}: AuthFieldProps) {
  const inputId =
    id ||
    label
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");

  return (
    <div>
      <div className="mb-2.5 flex items-center justify-between gap-3">
        <label
          htmlFor={inputId}
          className="block text-[13px] font-semibold text-[color:var(--auth-text)]/86"
        >
          {label}
        </label>

        {rightLabel}
      </div>

      <div className="relative">
        <span className="absolute start-5 top-1/2 -translate-y-1/2 text-[color:var(--auth-soft-muted)]">
          {icon}
        </span>

        <input
          {...inputProps}
          id={inputId}
          aria-invalid={Boolean(error)}
          className={`h-[54px] w-full rounded-2xl border bg-[var(--auth-input)] ps-14 pe-14 text-[14px] text-[color:var(--auth-text)] outline-none transition placeholder:text-[color:var(--auth-soft-muted)] focus:bg-[var(--auth-input-focus)] focus:ring-4 ${
            error
              ? "border-red-400/50 focus:border-red-400/70 focus:ring-red-500/10"
              : "border-[color:var(--auth-border)] focus:border-[#ff7b86]/60 focus:ring-[#ff7b86]/10"
          }`}
        />

        {endIcon ? (
          <span className="absolute end-5 top-1/2 -translate-y-1/2">
            {endIcon}
          </span>
        ) : null}
      </div>

      {error ? (
        <p className="mt-2 text-[12px] font-medium text-red-300">{error}</p>
      ) : null}
    </div>
  );
}
