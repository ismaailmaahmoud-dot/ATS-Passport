"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { ProductCard } from "@/components/product/shared/ProductCard";
import { ProductStatusPill } from "@/components/product/shared/ProductStatusPill";
import { plans, productSignals } from "./data";
import type { Plan } from "./types";

export function PricingPlans() {
  return (
    <>
      <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-3">
        {plans.map((plan) => (
          <PlanCard key={plan.key} plan={plan} />
        ))}
      </div>

      <ProductSignalStrip />
    </>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  const { t } = useTranslation("app");

  return (
    <ProductCard
      as="section"
      className={`relative flex min-h-[520px] flex-col overflow-hidden rounded-[14px] ${
        plan.highlighted ? "border-[#ff5f72]" : ""
      }`}
    >
      {plan.highlighted ? (
        <div className="absolute inset-y-0 start-0 w-1 bg-[#ff5f72]" />
      ) : null}

      <div className="flex flex-1 flex-col p-6">
        <div className="text-start">
          <ProductStatusPill
            tone={plan.highlighted ? "rose" : "slate"}
            className="mb-3 h-7 px-2.5"
          >
            {t(plan.label.key, {
              defaultValue: plan.label.defaultValue,
            })}
          </ProductStatusPill>

          <h2 className="ats-card-title text-[20px]">
            {t(plan.name.key, {
              defaultValue: plan.name.defaultValue,
            })}
          </h2>

          <p className="ats-card-description mt-3 min-h-[50px]">
            {t(plan.description.key, {
              defaultValue: plan.description.defaultValue,
            })}
          </p>
        </div>

        <div className="mt-5 rounded-[12px] border border-[#e4eaf2] bg-[#f9fbfd] p-4 [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035]">
          <p className="ats-soft-label text-[#8c99aa] [html[data-theme='dark']_&]:text-white/45">
            {t("pricing.bestFor", {
              defaultValue: "Best for",
            })}
          </p>

          <p className="mt-2 text-sm font-medium leading-6 text-[#34445a] [html[data-theme='dark']_&]:text-white/62">
            {t(plan.bestFor.key, {
              defaultValue: plan.bestFor.defaultValue,
            })}
          </p>
        </div>

        <div className="mt-5">
          <span className="text-[34px] font-semibold tracking-[-0.035em] text-[#121827] [html[data-theme='dark']_&]:text-white">
            {plan.price}
          </span>

          <span className="ms-2 text-sm text-[#66758b] [html[data-theme='dark']_&]:text-white/58">
            {t(plan.period.key, {
              defaultValue: plan.period.defaultValue,
            })}
          </span>

          {plan.billing ? (
            <p className="mt-2 text-sm font-semibold text-[#121827] [html[data-theme='dark']_&]:text-white/70">
              {t(plan.billing.key, {
                defaultValue: plan.billing.defaultValue,
              })}
            </p>
          ) : (
            <p className="mt-2 text-sm font-semibold opacity-0">Placeholder</p>
          )}
        </div>

        <Link
          href={plan.href}
          className={`mt-6 inline-flex h-11 w-full items-center justify-center rounded-[10px] border text-sm font-semibold transition ${
            plan.highlighted
              ? "border-[#ff5f72] bg-[#ff5f72] text-white hover:bg-[#d94b5f]"
              : "border-[#ff5f72] bg-white text-[#d94b5f] hover:bg-[#fff1f3] [html[data-theme='dark']_&]:bg-transparent [html[data-theme='dark']_&]:text-[#ff7b86]"
          }`}
        >
          {t(plan.cta.key, {
            defaultValue: plan.cta.defaultValue,
          })}
        </Link>

        <div className="mt-6 space-y-3.5">
          {plan.features.map((feature) => (
            <div key={feature.key} className="flex items-start gap-2.5">
              <span className="mt-0.5 text-[15px] leading-none text-[#ff5f72]">
                ✓
              </span>

              <p className="text-[14.5px] leading-6 text-[#34445a] [html[data-theme='dark']_&]:text-white/62">
                {t(feature.key, {
                  defaultValue: feature.defaultValue,
                })}
              </p>
            </div>
          ))}
        </div>
      </div>
    </ProductCard>
  );
}

function ProductSignalStrip() {
  const { t } = useTranslation("app");

  return (
    <section className="mt-10 rounded-[14px] border border-[#dde5ee] bg-white px-5 py-4 shadow-[0_8px_24px_rgba(15,23,42,0.03)] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035]">
      <div className="flex flex-col gap-3 text-center md:flex-row md:items-center md:justify-between md:text-start">
        <p className="ats-card-title text-sm">
          {t("pricing.signalTitle", {
            defaultValue: "Every plan is built around one outcome:",
          })}{" "}
          <span className="text-[#d94b5f]">
            {t("pricing.signalHighlight", {
              defaultValue: "a stronger targeted CV.",
            })}
          </span>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 md:justify-end">
          {productSignals.map((signal) => (
            <span
              key={signal.key}
              className="rounded-full border border-[#e4eaf2] bg-[#f9fbfd] px-3 py-1.5 text-xs font-semibold text-[#66758b] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-white/55"
            >
              {t(signal.key, {
                defaultValue: signal.defaultValue,
              })}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
