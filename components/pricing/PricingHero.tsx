"use client";

import { useTranslation } from "react-i18next";
import { ProductStatusPill } from "@/components/product/shared/ProductStatusPill";
import { flowItems } from "./data";

export function PricingHero() {
  const { t } = useTranslation("app");

  return (
    <header className="mx-auto max-w-3xl text-center">
      <ProductStatusPill tone="rose" className="mx-auto gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f72]" />
        {t("pricing.eyebrow", {
          defaultValue: "Pricing",
        })}
      </ProductStatusPill>

      <h1 className="mt-4 text-[34px] font-semibold leading-tight tracking-[-0.035em] text-[#121827] [html[data-theme='dark']_&]:text-white sm:text-[42px]">
        {t("pricing.title", {
          defaultValue: "Choose the path for your next application",
        })}
      </h1>

      <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-7 text-[#526078] [html[data-theme='dark']_&]:text-white/62">
        {t("pricing.description", {
          defaultValue:
            "Start with a simple CV scan, then unlock deeper CV/JD analysis and improvement tools when you are ready to apply.",
        })}
      </p>

      <div className="mx-auto mt-6 grid max-w-[620px] grid-cols-3 overflow-hidden rounded-[10px] border border-[#d8e0ea] bg-white text-xs font-semibold text-[#66758b] shadow-[0_8px_24px_rgba(15,23,42,0.035)] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-white/55">
        {flowItems.map((item, index) => (
          <div
            key={item.key}
            className={`px-3 py-3 ${
              index === 1
                ? "border-x border-[#e4eaf2] text-[#d94b5f] [html[data-theme='dark']_&]:border-white/10"
                : ""
            }`}
          >
            {t(item.key, {
              defaultValue: item.defaultValue,
            })}
          </div>
        ))}
      </div>
    </header>
  );
}
