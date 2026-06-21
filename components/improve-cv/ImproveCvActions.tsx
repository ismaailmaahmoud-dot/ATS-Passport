"use client";

import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { ProductCard } from "@/components/product/shared/ProductCard";
import { ProductIconBadge } from "@/components/product/shared/ProductIconBadge";
import { ProductStatusPill } from "@/components/product/shared/ProductStatusPill";
import { ImproveCvIcon } from "./ImproveCvIcons";
import type { TruthStatus } from "./types";

type ImproveCvActionsProps = {
  truthStatus: TruthStatus;
  onTruthSelect: (value: TruthStatus) => void;
};

type TruthOption = {
  value: TruthStatus;
  tone: "success" | "warning" | "accent" | "neutral";
  label: string;
  description: string;
};

type Translate = (key: string, options: { defaultValue: string }) => string;

export function ImproveCvActions({
  truthStatus,
  onTruthSelect,
}: ImproveCvActionsProps) {
  const { t } = useTranslation("app");

  const options: TruthOption[] = useMemo(
    () => [
      {
        value: "project",
        tone: "success",
        label: t("improveCv.truth.project", {
          defaultValue: "Used in a project",
        }),
        description: t("improveCv.truth.projectDescription", {
          defaultValue: "Safe to mention in experience bullets.",
        }),
      },
      {
        value: "learned",
        tone: "warning",
        label: t("improveCv.truth.learned", {
          defaultValue: "Learned only",
        }),
        description: t("improveCv.truth.learnedDescription", {
          defaultValue: "Mention as learning or training only.",
        }),
      },
      {
        value: "none",
        tone: "accent",
        label: t("improveCv.truth.none", {
          defaultValue: "Not applicable",
        }),
        description: t("improveCv.truth.noneDescription", {
          defaultValue: "Skip this skill and keep it out.",
        }),
      },
      {
        value: "unsure",
        tone: "neutral",
        label: t("improveCv.truth.unsure", {
          defaultValue: "Not sure",
        }),
        description: t("improveCv.truth.unsureDescription", {
          defaultValue: "Keep it for manual review.",
        }),
      },
    ],
    [t],
  );

  const selectedOption =
    options.find((item) => item.value === truthStatus) ?? options[0];

  const guidance = useMemo(() => {
    return getTruthGuidance(truthStatus, t);
  }, [truthStatus, t]);

  return (
    <ProductCard className="overflow-hidden p-0">
      <div className="grid gap-0 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="border-b border-[#dde5ee] bg-[#fbfdff] p-4 [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] lg:border-b-0 lg:border-e">
          <div className="flex items-start gap-3">
            <ProductIconBadge tone="emerald" size="md">
              <ImproveCvIcon name="shield" className="h-[18px] w-[18px]" />
            </ProductIconBadge>

            <div>
              <p className="ats-soft-label text-emerald-700 [html[data-theme='dark']_&]:text-emerald-300">
                {t("improveCv.truth.eyebrow", {
                  defaultValue: "Honesty check",
                })}
              </p>

              <h2 className="ats-card-title mt-1">
                {t("improveCv.truth.title", {
                  defaultValue: "Truth guard",
                })}
              </h2>

              <p className="ats-muted-text mt-2">
                {t("improveCv.truth.description", {
                  defaultValue:
                    "Confirm skills before adding them to the improved CV.",
                })}
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-[12px] border border-emerald-200 bg-emerald-50/75 px-3 py-3 [html[data-theme='dark']_&]:border-emerald-400/20 [html[data-theme='dark']_&]:bg-emerald-400/10">
            <span className="ats-soft-label block text-emerald-700 [html[data-theme='dark']_&]:text-emerald-300">
              {t("improveCv.truth.ruleLabel", {
                defaultValue: "Safety rule",
              })}
            </span>

            <p className="mt-1 text-[12px] font-semibold leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/62">
              {t("improveCv.truth.rule", {
                defaultValue:
                  "Only add what you can explain confidently in an interview.",
              })}
            </p>
          </div>
        </aside>

        <section className="min-w-0 p-4">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="ats-panel-title">
                  {t("improveCv.truth.questionTitle", {
                    defaultValue: "Suggested skill: Data Analysis (SQL)",
                  })}
                </h3>

                <ProductStatusPill tone={getSelectedTone(truthStatus)}>
                  {selectedOption.label}
                </ProductStatusPill>
              </div>

              <p className="ats-muted-text mt-1">
                {t("improveCv.truth.question", {
                  defaultValue:
                    "Have you used this skill in a real project, job, course, or practical task?",
                })}
              </p>
            </div>

            <div className="w-full rounded-[11px] border border-[#dde5ee] bg-[#fbfdff] px-3 py-2 text-start [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] sm:w-fit">
              <span className="ats-soft-label block text-[#66758b] [html[data-theme='dark']_&]:text-white/45">
                {t("improveCv.truth.currentDecision", {
                  defaultValue: "Current decision",
                })}
              </span>

              <strong className="ats-small-title mt-1 block">
                {guidance.decision}
              </strong>
            </div>
          </div>

          <div className="mt-4 grid gap-2 sm:grid-cols-2 2xl:grid-cols-4">
            {options.map((option) => (
              <TruthButton
                key={option.value}
                active={truthStatus === option.value}
                tone={option.tone}
                label={option.label}
                description={option.description}
                onClick={() => onTruthSelect(option.value)}
              />
            ))}
          </div>

          <div
            className={`mt-4 rounded-[14px] border px-4 py-3 ${getGuidanceClass(
              truthStatus,
            )}`}
          >
            <div className="grid gap-3 lg:grid-cols-2">
              <div>
                <p className="ats-soft-label text-[#66758b] [html[data-theme='dark']_&]:text-white/45">
                  {t("improveCv.truth.recommendedAction", {
                    defaultValue: "Recommended action",
                  })}
                </p>

                <p className="mt-1 text-[13px] font-semibold leading-5 text-[#121827] [html[data-theme='dark']_&]:text-white/78">
                  {guidance.action}
                </p>
              </div>

              <div>
                <p className="ats-soft-label text-[#66758b] [html[data-theme='dark']_&]:text-white/45">
                  {t("improveCv.truth.wordingRule", {
                    defaultValue: "CV wording rule",
                  })}
                </p>

                <p className="mt-1 text-[13px] font-semibold leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/62">
                  {guidance.wording}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </ProductCard>
  );
}

function TruthButton({
  active,
  tone,
  label,
  description,
  onClick,
}: {
  active: boolean;
  tone: "success" | "warning" | "accent" | "neutral";
  label: string;
  description: string;
  onClick: () => void;
}) {
  const activeClass =
    tone === "success"
      ? "border-emerald-500 bg-emerald-50 text-emerald-700 [html[data-theme='dark']_&]:border-emerald-400/30 [html[data-theme='dark']_&]:bg-emerald-400/10 [html[data-theme='dark']_&]:text-emerald-300"
      : tone === "warning"
        ? "border-amber-500 bg-amber-50 text-amber-700 [html[data-theme='dark']_&]:border-amber-400/30 [html[data-theme='dark']_&]:bg-amber-400/10 [html[data-theme='dark']_&]:text-amber-300"
        : tone === "accent"
          ? "border-[#ff5f72] bg-[#fff0f2] text-[#d94b5f] [html[data-theme='dark']_&]:border-[#ff7b86]/30 [html[data-theme='dark']_&]:bg-[#ff7b86]/10 [html[data-theme='dark']_&]:text-[#ff9aa5]"
          : "border-[#d8e0ea] bg-[#fbfdff] text-[#526078] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.04] [html[data-theme='dark']_&]:text-white/58";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`min-h-[76px] rounded-[12px] border px-3 py-2.5 text-start transition ${
        active
          ? activeClass
          : "border-[#dde5ee] bg-white text-[#526078] hover:border-[#d8e0ea] hover:text-[#121827] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-white/58 [html[data-theme='dark']_&]:hover:text-white"
      }`}
    >
      <span className="flex items-center gap-2 text-[12px] font-semibold">
        <ImproveCvIcon name={active ? "check" : "lock"} className="h-4 w-4" />
        <span>{label}</span>
      </span>

      <span className="mt-1.5 block text-[10.5px] font-medium leading-4 opacity-75">
        {description}
      </span>
    </button>
  );
}

function getTruthGuidance(status: TruthStatus, t: Translate) {
  if (status === "project") {
    return {
      decision: t("improveCv.truth.guidance.project.decision", {
        defaultValue: "Safe to add",
      }),
      action: t("improveCv.truth.guidance.project.action", {
        defaultValue:
          "Add SQL/Data Analysis inside a real project or experience bullet.",
      }),
      wording: t("improveCv.truth.guidance.project.wording", {
        defaultValue:
          "Use confident wording because you have practical proof for this skill.",
      }),
    };
  }

  if (status === "learned") {
    return {
      decision: t("improveCv.truth.guidance.learned.decision", {
        defaultValue: "Add carefully",
      }),
      action: t("improveCv.truth.guidance.learned.action", {
        defaultValue: "Mention it as learning, coursework, or training only.",
      }),
      wording: t("improveCv.truth.guidance.learned.wording", {
        defaultValue:
          "Avoid claiming professional ownership unless you used it in real work.",
      }),
    };
  }

  if (status === "none") {
    return {
      decision: t("improveCv.truth.guidance.none.decision", {
        defaultValue: "Skip this skill",
      }),
      action: t("improveCv.truth.guidance.none.action", {
        defaultValue: "Do not add this skill to the improved CV.",
      }),
      wording: t("improveCv.truth.guidance.none.wording", {
        defaultValue:
          "Keeping the CV honest is better than adding a keyword you cannot defend.",
      }),
    };
  }

  return {
    decision: t("improveCv.truth.guidance.unsure.decision", {
      defaultValue: "Needs review",
    }),
    action: t("improveCv.truth.guidance.unsure.action", {
      defaultValue:
        "Keep this suggestion paused until the user confirms the experience.",
    }),
    wording: t("improveCv.truth.guidance.unsure.wording", {
      defaultValue:
        "Use neutral wording or skip it until there is enough evidence.",
    }),
  };
}

function getSelectedTone(status: TruthStatus) {
  if (status === "project") return "emerald";
  if (status === "learned") return "amber";
  if (status === "none") return "rose";
  return "slate";
}

function getGuidanceClass(status: TruthStatus) {
  if (status === "project") {
    return "border-emerald-200 bg-emerald-50/70 [html[data-theme='dark']_&]:border-emerald-400/20 [html[data-theme='dark']_&]:bg-emerald-400/10";
  }

  if (status === "learned") {
    return "border-amber-200 bg-amber-50/70 [html[data-theme='dark']_&]:border-amber-400/20 [html[data-theme='dark']_&]:bg-amber-400/10";
  }

  if (status === "none") {
    return "border-[#ff5f72]/20 bg-[#fff0f2] [html[data-theme='dark']_&]:border-[#ff7b86]/20 [html[data-theme='dark']_&]:bg-[#ff7b86]/10";
  }

  return "border-[#dde5ee] bg-[#fbfdff] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035]";
}
