import type { HTMLAttributes, ReactNode } from "react";

type ProductCardVariant = "default" | "soft" | "strong";

type ProductCardProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  as?: "section" | "article" | "div" | "aside";
  variant?: ProductCardVariant;
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const variantClasses: Record<ProductCardVariant, string> = {
  default:
    "border-[#dde5ee] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.035)] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.04] [html[data-theme='dark']_&]:shadow-none",
  soft: "border-[#e4eaf2] bg-[#fbfdff] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035]",
  strong:
    "border-[#d8e0ea] bg-white shadow-[0_10px_28px_rgba(15,23,42,0.05)] [html[data-theme='dark']_&]:border-white/12 [html[data-theme='dark']_&]:bg-white/[0.055] [html[data-theme='dark']_&]:shadow-none",
};

export function ProductCard({
  as = "section",
  variant = "default",
  className,
  children,
  ...props
}: ProductCardProps) {
  const Component = as;

  return (
    <Component
      className={cn(
        "rounded-[14px] border",
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
