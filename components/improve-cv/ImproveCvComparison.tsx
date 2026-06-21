"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ProductButton } from "@/components/product/shared/ProductButton";
import { ProductCard } from "@/components/product/shared/ProductCard";
import { ProductSectionHeader } from "@/components/product/shared/ProductSectionHeader";
import { ProductStatusPill } from "@/components/product/shared/ProductStatusPill";
import {
  cvImprovementSignals,
  improvedStrongSignals,
  keywordItems,
  originalWeakSignals,
} from "./data";
import {
  ImpactBreakdownBarChart,
  ScoreLiftTrendChart,
} from "./ImproveCvCharts";
import { ImproveCvIcon } from "./ImproveCvIcons";
import styles from "./css/ImproveCvPage.module.css";

type ImproveCvComparisonProps = {
  currentScore: number;
  improvedScore: number;
};

export function ImproveCvComparison({
  currentScore,
  improvedScore,
}: ImproveCvComparisonProps) {
  const { t } = useTranslation("app");
  const [showScoreDetails, setShowScoreDetails] = useState(false);
  const lift = improvedScore - currentScore;

  return (
    <ProductCard className="overflow-hidden p-0">
      <div className="border-b border-[#dde5ee] bg-[linear-gradient(135deg,#fff7f8_0%,#ffffff_52%,#f8fbff_100%)] p-4 [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-[linear-gradient(135deg,rgba(255,123,134,0.12)_0%,rgba(255,255,255,0.035)_55%,rgba(255,255,255,0.02)_100%)] sm:p-5">
        <ProductSectionHeader
          title={t("improveCv.compare.title", {
            defaultValue: "CV changes preview",
          })}
          description={t("improveCv.compare.description", {
            defaultValue:
              "Review the actual CV wording first. Score details are available when you need a deeper breakdown.",
          })}
          action={
            <div className="flex flex-wrap items-center justify-start gap-2 sm:justify-end">
              <ProductStatusPill tone="emerald">
                +{lift}%{" "}
                {t("improveCv.compare.potentialLift", {
                  defaultValue: "potential lift",
                })}
              </ProductStatusPill>

              <ProductButton
                type="button"
                variant={showScoreDetails ? "secondary" : "neutral"}
                size="sm"
                onClick={() => setShowScoreDetails((current) => !current)}
              >
                {showScoreDetails
                  ? t("improveCv.compare.hideScoreDetails", {
                      defaultValue: "Hide score details",
                    })
                  : t("improveCv.compare.viewScoreDetails", {
                      defaultValue: "View score details",
                    })}

                <ImproveCvIcon
                  name={showScoreDetails ? "arrowLeft" : "arrowRight"}
                  className="h-4 w-4"
                />
              </ProductButton>
            </div>
          }
        />
      </div>

      <div className="p-4 sm:p-5">
        <div className="relative grid gap-4 lg:grid-cols-2">
          <CvColumn
            title={t("improveCv.compare.original", {
              defaultValue: "Original CV",
            })}
            score={currentScore}
            tone="accent"
            summaryTitle={t("improveCv.compare.weakSignals", {
              defaultValue: "Weak signals",
            })}
            signals={originalWeakSignals}
            signalKeyPrefix="weakSignalItems"
          >
            <OriginalCvContent />
          </CvColumn>

          <CvColumn
            title={t("improveCv.compare.improved", {
              defaultValue: "Improved version",
            })}
            score={improvedScore}
            tone="success"
            summaryTitle={t("improveCv.compare.strongSignals", {
              defaultValue: "What improved",
            })}
            signals={improvedStrongSignals}
            signalKeyPrefix="strongSignalItems"
          >
            <ImprovedCvContent />
          </CvColumn>

          <div className="pointer-events-none absolute start-1/2 top-[42%] hidden -translate-x-1/2 -translate-y-1/2 lg:block">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dde5ee] bg-white text-[#526078] shadow-[0_10px_24px_rgba(15,23,42,0.08)] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-[#070b16] [html[data-theme='dark']_&]:text-white/58">
              <ImproveCvIcon name="swap" className="h-4 w-4" />
            </div>
          </div>
        </div>

        {showScoreDetails ? (
          <AdvancedScoreInsights
            currentScore={currentScore}
            improvedScore={improvedScore}
          />
        ) : null}
      </div>
    </ProductCard>
  );
}

function AdvancedScoreInsights({
  currentScore,
  improvedScore,
}: {
  currentScore: number;
  improvedScore: number;
}) {
  const { t } = useTranslation("app");

  return (
    <div className="mt-5 border-t border-[#dde5ee] pt-5 [html[data-theme='dark']_&]:border-white/10">
      <div className="mb-4">
        <p className="ats-accent-label">
          {t("improveCv.compare.advanced.eyebrow", {
            defaultValue: "Advanced score details",
          })}
        </p>

        <h3 className="ats-section-title mt-1 text-[17px]">
          {t("improveCv.compare.advanced.title", {
            defaultValue: "See exactly where the score lift comes from.",
          })}
        </h3>
      </div>

      <div className="grid gap-3 xl:grid-cols-[minmax(0,1fr)_385px]">
        <ScoreLiftPanel
          currentScore={currentScore}
          improvedScore={improvedScore}
        />

        <ImpactBreakdownPanel />
      </div>

      <ImprovementSignalsStrip />
    </div>
  );
}

function ScoreLiftPanel({
  currentScore,
  improvedScore,
}: {
  currentScore: number;
  improvedScore: number;
}) {
  const { t } = useTranslation("app");
  const lift = improvedScore - currentScore;

  return (
    <div className="rounded-[16px] border border-[#dde5ee] bg-white/85 p-4 shadow-[0_10px_26px_rgba(15,23,42,0.05)] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.04]">
      <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="ats-card-title">
            {t("improveCv.compare.scoreLift.title", {
              defaultValue: "Score lift path",
            })}
          </h3>

          <p className="ats-muted-text mt-1">
            {t("improveCv.compare.scoreLift.description", {
              defaultValue:
                "Shows how targeted CV edits can raise the match score.",
            })}
          </p>
        </div>

        <span className="w-fit rounded-full bg-[#fff0f2] px-3 py-1 text-[11px] font-semibold text-[#d94b5f] [html[data-theme='dark']_&]:bg-[#ff7b86]/10 [html[data-theme='dark']_&]:text-[#ff9aa5]">
          +{lift}%{" "}
          {t("improveCv.compare.scoreLift.lift", {
            defaultValue: "lift",
          })}
        </span>
      </div>

      <div className="rounded-[14px] border border-[#dde5ee] bg-[#fbfdff] px-3 py-3 [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035]">
        <ScoreLiftTrendChart
          currentScore={currentScore}
          improvedScore={improvedScore}
        />
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <ScoreMiniStat
          label={t("improveCv.compare.scoreLift.current", {
            defaultValue: "Current",
          })}
          value={`${currentScore}%`}
          tone="rose"
        />

        <ScoreMiniStat
          label={t("improveCv.compare.scoreLift.liftLabel", {
            defaultValue: "Lift",
          })}
          value={`+${lift}%`}
          tone="accent"
        />

        <ScoreMiniStat
          label={t("improveCv.compare.scoreLift.improved", {
            defaultValue: "Improved",
          })}
          value={`${improvedScore}%`}
          tone="emerald"
        />
      </div>
    </div>
  );
}

function ScoreMiniStat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "rose" | "emerald" | "accent";
}) {
  return (
    <div
      className={`rounded-[12px] border px-3 py-2 ${
        tone === "emerald"
          ? "border-emerald-200 bg-emerald-50/80 text-emerald-700 [html[data-theme='dark']_&]:border-emerald-400/20 [html[data-theme='dark']_&]:bg-emerald-400/10 [html[data-theme='dark']_&]:text-emerald-300"
          : tone === "accent"
            ? "border-[#ff5f72]/25 bg-[#fff0f2] text-[#d94b5f] [html[data-theme='dark']_&]:border-[#ff7b86]/20 [html[data-theme='dark']_&]:bg-[#ff7b86]/10 [html[data-theme='dark']_&]:text-[#ff9aa5]"
            : "border-[#ff5f72]/20 bg-[#fff7f8] text-[#d94b5f] [html[data-theme='dark']_&]:border-[#ff7b86]/18 [html[data-theme='dark']_&]:bg-[#ff7b86]/8 [html[data-theme='dark']_&]:text-[#ff9aa5]"
      }`}
    >
      <span className="block text-[11px] font-semibold leading-none opacity-65">
        {label}
      </span>

      <strong className="mt-1 block text-[17px] font-semibold tracking-[-0.03em]">
        {value}
      </strong>
    </div>
  );
}

function ImpactBreakdownPanel() {
  const { t } = useTranslation("app");

  return (
    <div className="rounded-[16px] border border-[#dde5ee] bg-white/85 p-4 shadow-[0_10px_26px_rgba(15,23,42,0.05)] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.04]">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="ats-card-title">
            {t("improveCv.compare.breakdown.title", {
              defaultValue: "Impact breakdown",
            })}
          </h3>

          <p className="ats-muted-text mt-1">
            {t("improveCv.compare.breakdown.description", {
              defaultValue: "The main edits driving the improvement.",
            })}
          </p>
        </div>

        <ProductStatusPill tone="rose">
          {t("improveCv.compare.breakdown.pill", {
            defaultValue: "Score drivers",
          })}
        </ProductStatusPill>
      </div>

      <ImpactBreakdownBarChart />
    </div>
  );
}

function ImprovementSignalsStrip() {
  const { t } = useTranslation("app");

  return (
    <div className="mt-3 grid gap-2 md:grid-cols-2 xl:grid-cols-4">
      {cvImprovementSignals.map((item) => (
        <div
          key={item.label}
          className="rounded-[14px] border border-[#dde5ee] bg-white/85 px-3 py-3 shadow-[0_8px_20px_rgba(15,23,42,0.04)] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.04]"
        >
          <p className="ats-small-title">
            {getSignalDisplayLabel(item.label, t)}
          </p>

          <div className="mt-2 flex items-center gap-2">
            <span className="rounded-[8px] bg-[#fff0f2] px-2 py-1 text-[11px] font-semibold text-[#d94b5f] [html[data-theme='dark']_&]:bg-[#ff7b86]/10 [html[data-theme='dark']_&]:text-[#ff9aa5]">
              {t(
                `improveCv.compare.signals.states.${toTranslationKey(item.before)}`,
                {
                  defaultValue: item.before,
                },
              )}
            </span>

            <span className="text-[12px] font-semibold text-[#94a3b8]">→</span>

            <span className="rounded-[8px] bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-700 [html[data-theme='dark']_&]:bg-emerald-400/10 [html[data-theme='dark']_&]:text-emerald-300">
              {t(
                `improveCv.compare.signals.states.${toTranslationKey(item.after)}`,
                {
                  defaultValue: item.after,
                },
              )}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function getSignalDisplayLabel(
  label: string,
  t: (key: string, options: { defaultValue: string }) => string,
) {
  const normalizedLabel = label.trim().toLowerCase();

  const labelMap: Record<string, string> = {
    summary: t("improveCv.compare.signals.summary", {
      defaultValue: "Summary quality",
    }),
    keywords: t("improveCv.compare.signals.keywords", {
      defaultValue: "Keyword coverage",
    }),
    achievements: t("improveCv.compare.signals.achievements", {
      defaultValue: "Achievement strength",
    }),
    "ats clarity": t("improveCv.compare.signals.atsClarity", {
      defaultValue: "ATS clarity",
    }),
  };

  return labelMap[normalizedLabel] ?? label;
}

function CvColumn({
  title,
  score,
  tone,
  summaryTitle,
  signals,
  signalKeyPrefix,
  children,
}: {
  title: string;
  score: number;
  tone: "accent" | "success";
  summaryTitle: string;
  signals: string[];
  signalKeyPrefix: "weakSignalItems" | "strongSignalItems";
  children: ReactNode;
}) {
  const { t } = useTranslation("app");
  const isSuccess = tone === "success";

  return (
    <article>
      <div className="mb-2.5 flex items-center justify-between gap-3">
        <div>
          <h3 className="ats-panel-title">{title}</h3>

          <p className="ats-soft-muted-text mt-0.5">
            {isSuccess
              ? t("improveCv.compare.optimizedVersion", {
                  defaultValue: "Optimized for this JD",
                })
              : t("improveCv.compare.currentVersion", {
                  defaultValue: "Current uploaded version",
                })}
          </p>
        </div>

        <ProductStatusPill tone={isSuccess ? "emerald" : "rose"}>
          {score}%
        </ProductStatusPill>
      </div>

      <div
        className={`${styles.softCard} ${styles.scrollArea} max-h-[365px] min-h-[335px] overflow-y-auto rounded-[12px] p-4 ${
          isSuccess
            ? "border-emerald-200/80 [html[data-theme='dark']_&]:border-emerald-400/20"
            : "border-[#ff5f72]/20 [html[data-theme='dark']_&]:border-[#ff7b86]/18"
        }`}
      >
        {children}
      </div>

      <div
        className={`mt-3 rounded-[12px] border p-3 ${
          isSuccess
            ? "border-emerald-200 bg-emerald-50/70 [html[data-theme='dark']_&]:border-emerald-400/20 [html[data-theme='dark']_&]:bg-emerald-400/10"
            : "border-[#ff5f72]/20 bg-[#fff7f8] [html[data-theme='dark']_&]:border-[#ff7b86]/18 [html[data-theme='dark']_&]:bg-[#ff7b86]/8"
        }`}
      >
        <p
          className={`ats-soft-label ${
            isSuccess
              ? "text-emerald-700 [html[data-theme='dark']_&]:text-emerald-300"
              : "text-[#d94b5f] [html[data-theme='dark']_&]:text-[#ff9aa5]"
          }`}
        >
          {summaryTitle}
        </p>

        <ul className="mt-2 space-y-1.5">
          {signals.map((signal, index) => (
            <li
              key={signal}
              className="flex gap-2 text-[11.5px] font-semibold leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/60"
            >
              <span
                className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                  isSuccess ? "bg-emerald-600" : "bg-[#ff5f72]"
                }`}
              />

              {t(`improveCv.compare.${signalKeyPrefix}.${index}`, {
                defaultValue: signal,
              })}
            </li>
          ))}
        </ul>
      </div>

      <ProductButton variant="neutral" size="sm" className="mt-3 w-full">
        {isSuccess
          ? t("improveCv.compare.showImproved", {
              defaultValue: "Show full improved CV",
            })
          : t("improveCv.compare.showOriginal", {
              defaultValue: "Show full original CV",
            })}
      </ProductButton>
    </article>
  );
}

function OriginalCvContent() {
  const { t } = useTranslation("app");

  return (
    <div className="space-y-5 text-start">
      <CvSection
        title={t("improveCv.cv.summary", {
          defaultValue: "PROFESSIONAL SUMMARY",
        })}
      >
        <p className="text-[12.5px] font-medium leading-6 text-[#121827] [html[data-theme='dark']_&]:text-white/78">
          {t("improveCv.cv.originalSummary", {
            defaultValue:
              "Product Manager with experience in building products and working with cross-functional teams.",
          })}
        </p>
      </CvSection>

      <CvSection
        title={t("improveCv.cv.experience", {
          defaultValue: "EXPERIENCE",
        })}
      >
        <ExperienceHeader
          role={t("improveCv.cv.originalRole", {
            defaultValue: "Product Manager",
          })}
          company={t("improveCv.cv.originalCompany", {
            defaultValue: "FinTech Solutions",
          })}
          date={t("improveCv.cv.originalDate", {
            defaultValue: "Jan 2022 – Present",
          })}
        />

        <ul className="mt-3 list-disc space-y-2 ps-5 text-[12.5px] font-medium leading-6 text-[#121827] [html[data-theme='dark']_&]:text-white/78">
          <li>
            {t("improveCv.cv.originalBulletOne", {
              defaultValue:
                "Worked with engineers and designers to build product features.",
            })}
          </li>
          <li>
            {t("improveCv.cv.originalBulletTwo", {
              defaultValue: "Managed product backlog and prioritized tasks.",
            })}
          </li>
          <li>
            {t("improveCv.cv.originalBulletThree", {
              defaultValue: "Supported user research and usability testing.",
            })}
          </li>
          <li>
            {t("improveCv.cv.originalBulletFour", {
              defaultValue:
                "Monitored product performance and reported updates.",
            })}
          </li>
        </ul>
      </CvSection>

      <CvSection
        title={t("improveCv.cv.missing", {
          defaultValue: "MISSING FROM JD",
        })}
      >
        <div className="flex flex-wrap gap-1.5">
          {keywordItems.slice(0, 4).map((keyword) => (
            <span
              key={keyword}
              className="rounded-[7px] border border-[#dde5ee] bg-white px-2 py-1 text-[10.5px] font-bold text-[#526078] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.04] [html[data-theme='dark']_&]:text-white/58"
            >
              {t(`improveCv.cv.keywordItems.${toTranslationKey(keyword)}`, {
                defaultValue: keyword,
              })}
            </span>
          ))}
        </div>
      </CvSection>
    </div>
  );
}

function ImprovedCvContent() {
  const { t } = useTranslation("app");

  return (
    <div className="space-y-5 text-start">
      <CvSection
        title={t("improveCv.cv.summary", {
          defaultValue: "PROFESSIONAL SUMMARY",
        })}
      >
        <p className="text-[12.5px] font-medium leading-6 text-[#121827] [html[data-theme='dark']_&]:text-white/78">
          {t("improveCv.cv.improvedSummaryStart", {
            defaultValue: "Results-driven",
          })}{" "}
          <span className={styles.highlight}>
            {t("improveCv.cv.improvedSummaryHighlightOne", {
              defaultValue: "Product Manager with 3+ years of experience",
            })}
          </span>{" "}
          {t("improveCv.cv.improvedSummaryMiddle", {
            defaultValue: "building",
          })}{" "}
          <span className={styles.highlight}>
            {t("improveCv.cv.improvedSummaryHighlightTwo", {
              defaultValue: "user-centered fintech products",
            })}
          </span>
          .{" "}
          {t("improveCv.cv.improvedSummaryEnd", {
            defaultValue:
              "Skilled in roadmapping, user research, SQL analysis, and cross-functional delivery.",
          })}
        </p>
      </CvSection>

      <CvSection
        title={t("improveCv.cv.experience", {
          defaultValue: "EXPERIENCE",
        })}
      >
        <ExperienceHeader
          role={t("improveCv.cv.originalRole", {
            defaultValue: "Product Manager",
          })}
          company={t("improveCv.cv.originalCompany", {
            defaultValue: "FinTech Solutions",
          })}
          date={t("improveCv.cv.originalDate", {
            defaultValue: "Jan 2022 – Present",
          })}
        />

        <ul className="mt-3 list-disc space-y-2 ps-5 text-[12.5px] font-medium leading-6 text-[#121827] [html[data-theme='dark']_&]:text-white/78">
          <li>
            {t("improveCv.cv.improvedBulletOneStart", {
              defaultValue: "Led a",
            })}{" "}
            <span className={styles.highlight}>
              {t("improveCv.cv.improvedBulletOneHighlight", {
                defaultValue: "cross-functional team of 6",
              })}
            </span>{" "}
            {t("improveCv.cv.improvedBulletOneEnd", {
              defaultValue:
                "to launch 4 product features and improve activation by 28%.",
            })}
          </li>
          <li>
            {t("improveCv.cv.improvedBulletTwoStart", {
              defaultValue: "Owned the",
            })}{" "}
            <span className={styles.highlight}>
              {t("improveCv.cv.improvedBulletTwoHighlight", {
                defaultValue: "product roadmap",
              })}
            </span>{" "}
            {t("improveCv.cv.improvedBulletTwoEnd", {
              defaultValue:
                "and prioritized 20+ initiatives using user feedback and data.",
            })}
          </li>
          <li>
            {t("improveCv.cv.improvedBulletThreeStart", {
              defaultValue: "Used",
            })}{" "}
            <span className={styles.highlight}>
              {t("improveCv.cv.improvedBulletThreeHighlight", {
                defaultValue: "SQL and A/B testing",
              })}
            </span>{" "}
            {t("improveCv.cv.improvedBulletThreeEnd", {
              defaultValue: "to track adoption and improve product decisions.",
            })}
          </li>
          <li>
            {t("improveCv.cv.improvedBulletFour", {
              defaultValue:
                "Partnered with design, engineering, and stakeholders to deliver measurable outcomes.",
            })}
          </li>
        </ul>
      </CvSection>

      <CvSection
        title={t("improveCv.cv.keywordsAdded", {
          defaultValue: "KEYWORDS ADDED",
        })}
      >
        <div className="flex flex-wrap gap-1.5">
          {keywordItems.map((keyword) => (
            <span
              key={keyword}
              className="rounded-[7px] border border-emerald-200 bg-emerald-50 px-2 py-1 text-[10.5px] font-bold text-emerald-700 [html[data-theme='dark']_&]:border-emerald-400/20 [html[data-theme='dark']_&]:bg-emerald-400/10 [html[data-theme='dark']_&]:text-emerald-300"
            >
              {t(`improveCv.cv.keywordItems.${toTranslationKey(keyword)}`, {
                defaultValue: keyword,
              })}
            </span>
          ))}
        </div>
      </CvSection>
    </div>
  );
}

function CvSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h4 className="ats-cv-section-label mb-2.5">{title}</h4>
      {children}
    </section>
  );
}

function ExperienceHeader({
  role,
  company,
  date,
}: {
  role: string;
  company: string;
  date: string;
}) {
  return (
    <div>
      <p className="text-[12.5px] font-bold text-[#121827] [html[data-theme='dark']_&]:text-white">
        {role}
        <span className="px-2 text-[#66758b] [html[data-theme='dark']_&]:text-white/38">
          •
        </span>
        {company}
      </p>

      <p className="mt-1 text-[11.5px] font-semibold text-[#526078] [html[data-theme='dark']_&]:text-white/58">
        {date}
      </p>
    </div>
  );
}

function toTranslationKey(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, ".")
    .replace(/^\.+|\.+$/g, "");
}
