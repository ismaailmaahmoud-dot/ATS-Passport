"use client";

import { useTranslation } from "react-i18next";
import { privacyItems } from "../data";
import { HomeIcon } from "../HomeIcons";

export function PrivacySection() {
  const { t } = useTranslation("app");

  return (
    <section className="bg-[var(--home-section-bg)] px-5 py-8 text-[var(--home-text)] sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1320px] gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-[22px] border border-[color:var(--home-border)] bg-[var(--home-card)] p-6 shadow-[var(--home-shadow)]">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--home-accent-soft)] text-[var(--home-accent)]">
            <HomeIcon name="shield" className="h-6 w-6" />
          </span>

          <h2 className="mt-5 text-3xl font-black tracking-[-0.045em] text-[var(--home-text)]">
            {t("home.privacy.title", { defaultValue: "Private by design" })}
          </h2>

          <p className="mt-3 text-base leading-7 text-[var(--home-muted)]">
            {t("home.privacy.description", {
              defaultValue:
                "ATS Platform is user-focused. No recruiter pipeline, no company dashboard, and no sharing your files with employers.",
            })}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {privacyItems.map((item) => (
            <div
              key={item.title.key}
              className="rounded-[20px] border border-[color:var(--home-border)] bg-[var(--home-card)] p-5 shadow-[var(--home-shadow)]"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--home-accent-soft)] text-[var(--home-accent)]">
                <HomeIcon name={item.icon} className="h-5 w-5" />
              </span>

              <h3 className="mt-4 text-base font-black text-[var(--home-text)]">
                {t(item.title.key, { defaultValue: item.title.defaultValue })}
              </h3>

              <p className="mt-2 text-sm leading-6 text-[var(--home-muted)]">
                {t(item.description.key, {
                  defaultValue: item.description.defaultValue,
                })}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
