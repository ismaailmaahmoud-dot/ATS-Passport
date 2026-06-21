import type { ReactNode } from "react";

type ProductPageShellProps = {
  children: ReactNode;
  className?: string;
  size?: "default" | "wide";
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function ProductPageShell({
  children,
  className,
  size = "wide",
}: ProductPageShellProps) {
  return (
    <section
      className={cn(
        "mx-auto w-full px-4 py-5 sm:px-6 lg:px-8",
        size === "wide" ? "max-w-[1380px]" : "max-w-[1220px]",
        className,
      )}
    >
      {children}
    </section>
  );
}
