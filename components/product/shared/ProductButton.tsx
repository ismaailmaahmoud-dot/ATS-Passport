import type { ButtonHTMLAttributes, ReactNode } from "react";

type ProductButtonVariant =
  | "primary"
  | "secondary"
  | "neutral"
  | "ghost"
  | "successSoft"
  | "warningSoft";

type ProductButtonSize = "sm" | "md" | "lg";

type ProductButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: ProductButtonVariant;
  size?: ProductButtonSize;
  isLoading?: boolean;
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const variantClasses: Record<ProductButtonVariant, string> = {
  primary:
    "border border-transparent bg-[#ff5f72] text-white shadow-[0_6px_14px_rgba(255,95,114,0.16)] hover:bg-[#d94b5f] disabled:bg-[#ff9aa5] [html[data-theme='dark']_&]:bg-[#ff5f72] [html[data-theme='dark']_&]:hover:bg-[#ff7b86]",
  secondary:
    "border border-[#ff5f72] bg-white text-[#d94b5f] hover:bg-[#fff1f3] [html[data-theme='dark']_&]:bg-transparent [html[data-theme='dark']_&]:text-[#ff7b86] [html[data-theme='dark']_&]:hover:bg-white/[0.04]",
  neutral:
    "border border-[#d8e0ea] bg-white text-[#121827] hover:bg-[#f8fafc] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-white [html[data-theme='dark']_&]:hover:bg-white/[0.06]",
  ghost:
    "border border-transparent bg-transparent text-[#526078] hover:bg-[#f8fafc] hover:text-[#121827] [html[data-theme='dark']_&]:text-white/58 [html[data-theme='dark']_&]:hover:bg-white/[0.04] [html[data-theme='dark']_&]:hover:text-white",
  successSoft:
    "border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 [html[data-theme='dark']_&]:border-emerald-400/20 [html[data-theme='dark']_&]:bg-emerald-400/10 [html[data-theme='dark']_&]:text-emerald-300",
  warningSoft:
    "border border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100 [html[data-theme='dark']_&]:border-amber-400/20 [html[data-theme='dark']_&]:bg-amber-400/10 [html[data-theme='dark']_&]:text-amber-300",
};

const sizeClasses: Record<ProductButtonSize, string> = {
  sm: "h-9 rounded-[9px] px-3 text-[12px]",
  md: "h-10 rounded-[10px] px-4 text-[12.5px]",
  lg: "h-11 rounded-[10px] px-5 text-sm",
};

export function ProductButton({
  children,
  variant = "neutral",
  size = "md",
  isLoading = false,
  disabled,
  className,
  ...props
}: ProductButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled || isLoading}
      className={cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold transition disabled:cursor-not-allowed disabled:opacity-70",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {isLoading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : null}
      {children}
    </button>
  );
}
