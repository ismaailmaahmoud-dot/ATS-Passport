import type { ReactNode } from "react";

type ProductIconBadgeTone = "rose" | "emerald" | "amber" | "slate";

type ProductIconBadgeProps = {
  children: ReactNode;
  tone?: ProductIconBadgeTone;
  size?: "sm" | "md";
  className?: string;
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const toneClasses: Record<ProductIconBadgeTone, string> = {
  rose: "bg-[#fff0f2] text-[#ff5f72] [html[data-theme='dark']_&]:bg-[#ff7b86]/12 [html[data-theme='dark']_&]:text-[#ff9aa5]",
  emerald:
    "bg-emerald-50 text-emerald-600 [html[data-theme='dark']_&]:bg-emerald-400/12 [html[data-theme='dark']_&]:text-emerald-300",
  amber:
    "bg-amber-50 text-amber-600 [html[data-theme='dark']_&]:bg-amber-400/12 [html[data-theme='dark']_&]:text-amber-300",
  slate:
    "bg-slate-100 text-slate-500 [html[data-theme='dark']_&]:bg-white/[0.06] [html[data-theme='dark']_&]:text-white/58",
};

const sizeClasses = {
  sm: "h-8 w-8 rounded-[9px]",
  md: "h-9 w-9 rounded-[10px]",
};

export function ProductIconBadge({
  children,
  tone = "rose",
  size = "md",
  className,
}: ProductIconBadgeProps) {
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center",
        toneClasses[tone],
        sizeClasses[size],
        className,
      )}
    >
      {children}
    </span>
  );
}
