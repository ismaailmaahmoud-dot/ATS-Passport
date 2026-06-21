import type { SectionHeaderProps } from "../types";

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  action,
}: SectionHeaderProps) {
  return (
    <div
      className={
        align === "center"
          ? "mx-auto max-w-3xl text-center"
          : "max-w-2xl text-start"
      }
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-[var(--home-accent)]">
            {eyebrow}
          </p>

          <h2 className="mt-3 text-balance text-3xl font-black tracking-[-0.045em] text-[var(--home-text)] sm:text-4xl">
            {title}
          </h2>
        </div>

        {action}
      </div>

      <p className="mt-4 text-pretty text-base leading-7 text-[var(--home-muted)]">
        {description}
      </p>
    </div>
  );
}
