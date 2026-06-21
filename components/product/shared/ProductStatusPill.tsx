import type { ReactNode } from "react";

type ProductStatusPillTone = "rose" | "emerald" | "amber" | "slate";

type ProductStatusPillProps = {
  children: ReactNode;
  tone?: ProductStatusPillTone;
  className?: string;
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const toneClasses: Record<ProductStatusPillTone, string> = {
  rose: "border-[#ff5f72]/20 bg-[#fff0f2] text-[#d94b5f] [html[data-theme='dark']_&]:border-[#ff7b86]/20 [html[data-theme='dark']_&]:bg-[#ff7b86]/10 [html[data-theme='dark']_&]:text-[#ff9aa5]",
  emerald:
    "border-emerald-200 bg-emerald-50 text-emerald-700 [html[data-theme='dark']_&]:border-emerald-400/20 [html[data-theme='dark']_&]:bg-emerald-400/10 [html[data-theme='dark']_&]:text-emerald-300",
  amber:
    "border-amber-200 bg-amber-50 text-amber-700 [html[data-theme='dark']_&]:border-amber-400/20 [html[data-theme='dark']_&]:bg-amber-400/10 [html[data-theme='dark']_&]:text-amber-300",
  slate:
    "border-[#dde5ee] bg-white text-[#66758b] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.04] [html[data-theme='dark']_&]:text-white/58",
};

export function ProductStatusPill({
  children,
  tone = "slate",
  className,
}: ProductStatusPillProps) {
  return (
    <span
      className={cn(
        "inline-flex h-8 items-center rounded-[9px] border px-3 text-[12px] font-semibold leading-none tracking-[-0.01em]",
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
