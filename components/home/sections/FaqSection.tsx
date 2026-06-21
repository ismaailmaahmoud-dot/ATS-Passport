"use client";

import { useTranslation } from "react-i18next";
import { faqs } from "../data";
import { SectionHeader } from "./SectionHeader";

export function FaqSection() {
  const { t } = useTranslation("app");

  return (
    <section
      id="faq"
      className="bg-[var(--home-section-bg)] px-5 py-8 text-[var(--home-text)] sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          eyebrow={t("home.faq.eyebrow", { defaultValue: "FAQ" })}
          title={t("home.faq.title", {
            defaultValue: "Clear answers before users start",
          })}
          description={t("home.faq.description", {
            defaultValue:
              "Reduce hesitation and explain the product in simple job-seeker language.",
          })}
        />

        <div className="mt-8 grid gap-4">
          {faqs.map((faq) => (
            <details
              key={faq.question.key}
              className="group rounded-[18px] border border-[color:var(--home-border)] bg-[var(--home-card)] p-5 shadow-[var(--home-shadow)] open:border-[rgba(255,95,114,0.35)]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-black text-[var(--home-text)]">
                {t(faq.question.key, {
                  defaultValue: faq.question.defaultValue,
                })}

                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--home-card-soft)] text-[var(--home-muted)] transition group-open:rotate-45 group-open:bg-[var(--home-accent-soft)] group-open:text-[var(--home-accent)]">
                  +
                </span>
              </summary>

              <p className="mt-3 text-sm leading-7 text-[var(--home-muted)]">
                {t(faq.answer.key, { defaultValue: faq.answer.defaultValue })}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
