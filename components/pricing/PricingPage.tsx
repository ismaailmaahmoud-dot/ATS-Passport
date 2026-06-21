"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { ProductPageShell } from "@/components/product/shared/ProductPageShell";
import { PricingComparison } from "./PricingComparison";
import { PricingFaq } from "./PricingFaq";
import { PricingHero } from "./PricingHero";
import { PricingPlans } from "./PricingPlans";

export function PricingPage() {
  return (
    <main className="min-h-[100svh] bg-[#f8fafc] text-[#121827] [html[data-theme='dark']_&]:bg-[#070b16] [html[data-theme='dark']_&]:text-white">
      <ProductPageShell size="default" className="py-10 lg:py-12">
        <PricingHero />
        <PricingPlans />
        <PricingComparison />
        <PricingFaq />
        <PricingFinalCta />
      </ProductPageShell>
    </main>
  );
}

function PricingFinalCta() {
  const { t } = useTranslation("app");

  return (
    <section className="mt-10 rounded-[16px] border border-[#121827] bg-[#121827] p-6 text-center text-white shadow-[0_10px_28px_rgba(15,23,42,0.08)] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.045]">
      <p className="ats-section-title text-white">
        {t("pricing.finalCta.title", {
          defaultValue: "Not sure which plan fits?",
        })}
      </p>

      <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-white/68">
        {t("pricing.finalCta.description", {
          defaultValue:
            "Start with one free scan. Upload your CV, paste a real job description, and see what your next improvement should be.",
        })}
      </p>

      <Link
        href="/analyze"
        className="mt-5 inline-flex h-11 items-center justify-center rounded-[10px] bg-[#ff5f72] px-6 text-sm font-semibold text-white transition hover:bg-[#d94b5f]"
      >
        {t("pricing.finalCta.action", {
          defaultValue: "Start free CV scan",
        })}
      </Link>
    </section>
  );
}
