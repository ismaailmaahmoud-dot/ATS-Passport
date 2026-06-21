"use client";

import { useTranslation } from "react-i18next";
import { features } from "../data";
import { HomeIcon } from "../HomeIcons";
import type { HomeCardItem } from "../types";
import { SectionHeader } from "./SectionHeader";

export function FeaturesGrid() {
  const { t } = useTranslation("app");

  return (
    <section
      id="features"
      className="bg-[var(--home-section-bg)] px-5 py-8 text-[var(--home-text)] sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1320px]">
        <SectionHeader
          eyebrow={t("home.features.eyebrow", {
            defaultValue: "Product features",
          })}
          title={t("home.features.title", {
            defaultValue: "Everything a job seeker needs before applying",
          })}
          description={t("home.features.description", {
            defaultValue:
              "Keep the main result simple, then allow deeper analysis when the user wants more detail.",
          })}
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <InfoCard key={feature.title.key} item={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

function InfoCard({ item }: { item: HomeCardItem }) {
  const { t } = useTranslation("app");

  return (
    <div className="rounded-[22px] border border-[color:var(--home-border)] bg-[var(--home-card)] p-5 shadow-[var(--home-shadow)] transition hover:-translate-y-1 hover:border-[rgba(255,95,114,0.35)]">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--home-accent-soft)] text-[var(--home-accent)]">
        <HomeIcon name={item.icon} className="h-6 w-6" />
      </span>

      <h3 className="mt-5 text-lg font-black tracking-[-0.025em] text-[var(--home-text)]">
        {t(item.title.key, { defaultValue: item.title.defaultValue })}
      </h3>

      <p className="mt-3 text-sm leading-7 text-[var(--home-muted)]">
        {t(item.description.key, {
          defaultValue: item.description.defaultValue,
        })}
      </p>
    </div>
  );
}
