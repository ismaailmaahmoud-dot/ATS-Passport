"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { ProductCard } from "@/components/product/shared/ProductCard";
import { ProductSectionHeader } from "@/components/product/shared/ProductSectionHeader";
import { comparisonRows, plans } from "./data";

export function PricingComparison() {
  const { t } = useTranslation("app");

  return (
    <ProductCard className="mt-10 p-5 sm:p-6">
      <ProductSectionHeader
        eyebrow={t("pricing.compare.eyebrow", {
          defaultValue: "Analysis depth",
        })}
        title={t("pricing.compare.title", {
          defaultValue: "Compare what each plan unlocks",
        })}
        description={t("pricing.compare.description", {
          defaultValue:
            "Choose the level of CV and job description analysis you need before applying.",
        })}
        action={
          <Link
            href="/analyze"
            className="inline-flex h-10 items-center justify-center rounded-[10px] border border-[#ff5f72] bg-white px-4 text-sm font-semibold text-[#d94b5f] transition hover:bg-[#fff1f3] [html[data-theme='dark']_&]:bg-transparent [html[data-theme='dark']_&]:text-[#ff7b86]"
          >
            {t("pricing.compare.action", {
              defaultValue: "Try free scan",
            })}
          </Link>
        }
      />

      <div className="mt-5 overflow-hidden rounded-[10px] border border-[#e4eaf2] [html[data-theme='dark']_&]:border-white/10">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-separate border-spacing-0 text-start">
            <thead>
              <tr className="bg-[#f9fbfd] [html[data-theme='dark']_&]:bg-white/[0.035]">
                <th className="border-b border-[#e4eaf2] px-4 py-3 text-start [html[data-theme='dark']_&]:border-white/10">
                  <span className="ats-soft-label text-[#8c99aa] [html[data-theme='dark']_&]:text-white/45">
                    {t("pricing.compare.feature", {
                      defaultValue: "Feature",
                    })}
                  </span>
                </th>

                {plans.map((plan) => (
                  <th
                    key={plan.key}
                    className="border-b border-[#e4eaf2] px-4 py-3 text-start [html[data-theme='dark']_&]:border-white/10"
                  >
                    <span
                      className={
                        plan.highlighted
                          ? "ats-small-title text-[#d94b5f]"
                          : "ats-small-title"
                      }
                    >
                      {t(plan.name.key, {
                        defaultValue: plan.name.defaultValue,
                      })}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {comparisonRows.map((row) => (
                <tr
                  key={row.key}
                  className="transition hover:bg-[#fafbfd] [html[data-theme='dark']_&]:hover:bg-white/[0.025]"
                >
                  <td className="border-b border-[#eef2f6] px-4 py-3 [html[data-theme='dark']_&]:border-white/10">
                    <span className="ats-panel-title text-[13.5px]">
                      {t(row.feature.key, {
                        defaultValue: row.feature.defaultValue,
                      })}
                    </span>
                  </td>

                  {plans.map((plan) => {
                    const value = row.values[plan.key];

                    return (
                      <td
                        key={`${row.key}-${plan.key}`}
                        className="border-b border-[#eef2f6] px-4 py-3 [html[data-theme='dark']_&]:border-white/10"
                      >
                        <span
                          className={
                            plan.highlighted
                              ? "text-sm font-semibold text-[#d94b5f]"
                              : "text-sm font-medium text-[#66758b] [html[data-theme='dark']_&]:text-white/58"
                          }
                        >
                          {t(value.key, {
                            defaultValue: value.defaultValue,
                          })}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ProductCard>
  );
}
