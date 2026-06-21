import type { ButtonHTMLAttributes, ReactNode } from "react";

type AuthButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  isLoading?: boolean;
  showArrow?: boolean;
};

export function AuthButton({
  children,
  isLoading = false,
  showArrow = false,
  disabled,
  className = "",
  ...props
}: AuthButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || isLoading}
      className={`group flex h-[56px] w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[var(--auth-accent)] to-[var(--auth-accent-strong)] text-[15px] font-bold text-white shadow-xl shadow-[#d94b5f]/25 transition hover:-translate-y-0.5 hover:shadow-[#d94b5f]/35 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 ${className}`}
    >
      {isLoading ? (
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
      ) : null}

      <span>{children}</span>

      {!isLoading && showArrow ? (
        <span
          aria-hidden="true"
          className="text-xl leading-none transition group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
        >
          →
        </span>
      ) : null}
    </button>
  );
}
