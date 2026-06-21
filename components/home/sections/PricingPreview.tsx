"use client";

import { useTranslation } from "react-i18next";
import { pricingCards } from "../data";
import { HomeIcon } from "../HomeIcons";
import type { PricingCard as PricingCardType } from "../types";
import { SectionHeader } from "./SectionHeader";

export function PricingPreview() {
  const { t } = useTranslation("app");

  return (
    <section
      id="pricing"
      className="bg-[var(--home-section-bg)] px-5 py-8 text-[var(--home-text)] sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1320px]">
        <SectionHeader
          eyebrow={t("home.pricing.eyebrow", {
            defaultValue: "Pricing preview",
          })}
          title={t("home.pricing.title", {
            defaultValue:
              "Start with analysis, upgrade when you need a better CV",
          })}
          description={t("home.pricing.description", {
            defaultValue:
              "Keep pricing simple and tied directly to the product phases.",
          })}
        />

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {pricingCards.map((card) => (
            <PricingCard key={card.name.key} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingCard({ card }: { card: PricingCardType }) {
  const { t } = useTranslation("app");

  return (
    <div
      className={
        card.highlighted
          ? "rounded-[22px] border border-[rgba(255,95,114,0.34)] bg-[var(--home-accent-card)] p-6 shadow-[var(--home-shadow-strong)]"
          : "rounded-[22px] border border-[color:var(--home-border)] bg-[var(--home-card)] p-6 shadow-[var(--home-shadow)]"
      }
    >
      <p className="text-lg font-black text-[var(--home-text)]">
        {t(card.name.key, { defaultValue: card.name.defaultValue })}
      </p>

      <div className="mt-4 flex items-end gap-2">
        <strong className="text-4xl font-black tracking-[-0.06em] text-[var(--home-text)]">
          {card.price}
        </strong>

        {card.highlighted ? (
          <span className="mb-1 rounded-full bg-[var(--home-accent)] px-2.5 py-1 text-xs font-black text-white">
            {t("home.pricing.recommended", { defaultValue: "Recommended" })}
          </span>
        ) : null}
      </div>

      <p className="mt-3 text-sm leading-6 text-[var(--home-muted)]">
        {t(card.description.key, {
          defaultValue: card.description.defaultValue,
        })}
      </p>

      <div className="mt-6 grid gap-3">
        {card.items.map((item) => (
          <div key={item.key} className="flex items-center gap-3">
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--home-accent-soft)] text-[var(--home-accent)]">
              <HomeIcon name="check" className="h-3.5 w-3.5" />
            </span>

            <span className="text-sm font-semibold text-[var(--home-muted)]">
              {t(item.key, { defaultValue: item.defaultValue })}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
