"use client";

import { useTranslation } from "react-i18next";
import { ProductCard } from "@/components/product/shared/ProductCard";
import { faqs } from "./data";

export function PricingFaq() {
  const { t } = useTranslation("app");

  return (
    <section className="mt-10">
      <div className="mb-5 flex items-center gap-5">
        <div className="ats-divider-line" />

        <h2 className="ats-section-title text-center">
          {t("pricing.faq.title", {
            defaultValue: "Frequently asked questions",
          })}
        </h2>

        <div className="ats-divider-line" />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {faqs.map((faq) => (
          <ProductCard key={faq.question.key} as="article" className="p-5">
            <h3 className="ats-card-title">
              {t(faq.question.key, {
                defaultValue: faq.question.defaultValue,
              })}
            </h3>

            <p className="ats-card-description mt-2">
              {t(faq.answer.key, {
                defaultValue: faq.answer.defaultValue,
              })}
            </p>
          </ProductCard>
        ))}
      </div>
    </section>
  );
}
