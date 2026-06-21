"use client";

import { useTranslation } from "react-i18next";
import {
  ResultsAlertIcon,
  ResultsCheckIcon,
  ResultsFileIcon,
  ResultsShieldIcon,
  ResultsSparklesIcon,
  ResultsTargetIcon,
  ResultsTrendIcon,
} from "@/components/icons/ResultsIcons";
import { resultTabs } from "./data";
import type { IconComponent, TabKey } from "./types";

const tabIcons: Record<TabKey, IconComponent> = {
  overview: ResultsTargetIcon,
  matchDetails: ResultsFileIcon,
  missingSkills: ResultsSparklesIcon,
  missingKeywords: ResultsAlertIcon,
  recommendations: ResultsShieldIcon,
  improvedCv: ResultsTrendIcon,
  history: ResultsCheckIcon,
};

export function ResultsTabs({
  activeTab,
  onChange,
}: {
  activeTab: TabKey;
  onChange: (tab: TabKey) => void;
}) {
  const { t } = useTranslation("app");

  return (
    <nav
      aria-label={t("results.tabs.ariaLabel", {
        defaultValue: "Analysis result sections",
      })}
      className="overflow-x-auto rounded-[14px] border border-[#dde5ee] bg-white p-1.5 shadow-[0_8px_24px_rgba(15,23,42,0.035)] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.04] [html[data-theme='dark']_&]:shadow-none"
    >
      <div className="flex min-w-max items-center gap-1.5">
        {resultTabs.map((tab) => {
          const Icon = tabIcons[tab.key];
          const isActive = activeTab === tab.key;

          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onChange(tab.key)}
              className={`inline-flex h-10 items-center justify-center gap-2 rounded-[10px] px-3.5 text-[12.5px] font-bold transition ${
                isActive
                  ? "bg-[#ff5f72] text-white shadow-[0_6px_14px_rgba(255,95,114,0.16)]"
                  : "text-[#526078] hover:bg-[#f8fafc] hover:text-[#121827] [html[data-theme='dark']_&]:text-white/58 [html[data-theme='dark']_&]:hover:bg-white/[0.05] [html[data-theme='dark']_&]:hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4" />

              <span>
                {t(`results.tabs.${tab.key}`, {
                  defaultValue: tab.label,
                })}
              </span>

              {tab.badge ? (
                <strong
                  className={`rounded-full px-2 py-0.5 text-[10.5px] ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-[#fff0f2] text-[#d94b5f] [html[data-theme='dark']_&]:bg-[#ff7b86]/12 [html[data-theme='dark']_&]:text-[#ff9aa5]"
                  }`}
                >
                  {tab.badge}
                </strong>
              ) : null}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
