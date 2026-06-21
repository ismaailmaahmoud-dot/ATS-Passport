"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { HomeIcon } from "../HomeIcons";

export function FinalCta() {
  const { t } = useTranslation("app");

  return (
    <section className="bg-[var(--home-section-bg)] px-5 py-8 pb-12 text-[var(--home-text)] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1320px]">
        <div className="relative overflow-hidden rounded-[24px] border border-[rgba(255,95,114,0.28)] bg-[var(--home-accent-card)] p-7 shadow-[var(--home-shadow-strong)] sm:p-10">
          <div className="absolute -end-16 -top-16 h-72 w-72 rounded-full bg-[rgba(255,95,114,0.18)] blur-3xl" />
          <div className="absolute -bottom-24 start-1/3 h-72 w-72 rounded-full bg-[rgba(255,123,134,0.12)] blur-3xl" />

          <div className="relative grid gap-7 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-[var(--home-accent-strong)]">
                {t("home.cta.eyebrow", {
                  defaultValue: "Ready to apply smarter?",
                })}
              </p>

              <h2 className="mt-3 max-w-2xl text-3xl font-black tracking-[-0.045em] text-[var(--home-text)] sm:text-4xl">
                {t("home.cta.title", {
                  defaultValue:
                    "Improve your CV before sending your next application",
                })}
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--home-muted)]">
                {t("home.cta.description", {
                  defaultValue:
                    "Upload your CV, add a job description, and get a focused report that helps you close the gap.",
                })}
              </p>
            </div>

            <Link
              href="/analyze"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-[var(--home-accent)] px-7 text-sm font-black text-white shadow-[0_18px_38px_rgba(255,95,114,0.28)] transition hover:bg-[var(--home-accent-strong)]"
            >
              {t("home.cta.button", { defaultValue: "Analyze my CV" })}
              <HomeIcon name="spark" className="ms-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
