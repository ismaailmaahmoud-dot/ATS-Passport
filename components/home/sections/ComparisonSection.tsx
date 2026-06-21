"use client";

import { useTranslation } from "react-i18next";
import { comparisonRows } from "../data";
import type { ComparisonRow as ComparisonRowType } from "../types";

export function ComparisonSection() {
  const { t } = useTranslation("app");

  return (
    <section className="bg-[var(--home-section-bg)] px-5 py-8 text-[var(--home-text)] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1320px]">
        <div className="overflow-hidden rounded-[24px] border border-[color:var(--home-border)] bg-[var(--home-card)] shadow-[var(--home-shadow-strong)]">
          <div className="grid gap-0 lg:grid-cols-[0.88fr_1.12fr]">
            <div className="border-b border-[color:var(--home-border)] bg-[var(--home-card-soft)] p-6 sm:p-8 lg:border-b-0 lg:border-e">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-[var(--home-accent)]">
                {t("home.compare.eyebrow", {
                  defaultValue: "CV vs JD comparison",
                })}
              </p>

              <h2 className="mt-4 max-w-md text-3xl font-black tracking-[-0.045em] text-[var(--home-text)] sm:text-4xl">
                {t("home.compare.title", {
                  defaultValue:
                    "Compare what the job needs with what your CV shows",
                })}
              </h2>

              <p className="mt-4 max-w-md text-base leading-7 text-[var(--home-muted)]">
                {t("home.compare.description", {
                  defaultValue:
                    "Make the gap visible. Users can quickly understand what is matched, what is weak, and what should be added before applying.",
                })}
              </p>

              <div className="mt-6 rounded-2xl border border-[rgba(255,95,114,0.24)] bg-[var(--home-accent-card)] p-4">
                <p className="text-sm font-black text-[var(--home-text)]">
                  {t("home.compare.rewriteTitle", {
                    defaultValue: "Suggested rewrite",
                  })}
                </p>

                <p className="mt-2 text-sm leading-6 text-[var(--home-muted)]">
                  {t("home.compare.rewriteText", {
                    defaultValue:
                      "Add testing and SQL experience with measurable outcomes, not just keyword stuffing.",
                  })}
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-8">
              <div className="grid gap-3">
                {comparisonRows.map((row) => (
                  <ComparisonRow key={row.required.key} row={row} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ComparisonRow({ row }: { row: ComparisonRowType }) {
  const { t } = useTranslation("app");

  const isMatched = row.status === "matched";

  const statusText =
    row.status === "matched"
      ? t("home.compare.status.matched", { defaultValue: "Matched" })
      : row.status === "weak"
        ? t("home.compare.status.weak", { defaultValue: "Weak" })
        : t("home.compare.status.missing", { defaultValue: "Missing" });

  return (
    <div className="grid gap-3 rounded-[18px] border border-[color:var(--home-border)] bg-[var(--home-card-soft)] p-4 sm:grid-cols-[1fr_1fr_auto] sm:items-center">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.14em] text-[var(--home-soft-muted)]">
          {t("home.compare.required", { defaultValue: "Job requires" })}
        </p>

        <p className="mt-1 text-sm font-bold text-[var(--home-text)]">
          {t(row.required.key, { defaultValue: row.required.defaultValue })}
        </p>
      </div>

      <div>
        <p className="text-xs font-black uppercase tracking-[0.14em] text-[var(--home-soft-muted)]">
          {t("home.compare.found", { defaultValue: "Your CV shows" })}
        </p>

        <p className="mt-1 text-sm font-bold text-[var(--home-muted)]">
          {t(row.found.key, { defaultValue: row.found.defaultValue })}
        </p>
      </div>

      <span
        className={
          isMatched
            ? "rounded-full bg-emerald-50 px-3 py-1.5 text-center text-xs font-black text-emerald-700 dark:bg-emerald-500/12 dark:text-emerald-300"
            : "rounded-full bg-[var(--home-accent-soft)] px-3 py-1.5 text-center text-xs font-black text-[var(--home-accent-strong)]"
        }
      >
        {statusText}
      </span>
    </div>
  );
}
