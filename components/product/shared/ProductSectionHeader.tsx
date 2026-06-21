import type { ReactNode } from "react";

type ProductSectionHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  eyebrow?: ReactNode;
  className?: string;
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function ProductSectionHeader({
  title,
  description,
  action,
  eyebrow,
  className,
}: ProductSectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 text-start sm:flex-row sm:items-start sm:justify-between",
        className,
      )}
    >
      <div>
        {eyebrow ? (
          <p className="mb-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#d94b5f] [html[data-theme='dark']_&]:text-[#ff9aa5]">
            {eyebrow}
          </p>
        ) : null}

        <h2 className="text-[17px] font-extrabold tracking-[-0.025em] text-[#121827] [html[data-theme='dark']_&]:text-white">
          {title}
        </h2>

        {description ? (
          <p className="mt-1 text-[12.5px] font-medium leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
            {description}
          </p>
        ) : null}
      </div>

      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
