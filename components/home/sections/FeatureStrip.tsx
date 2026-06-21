"use client";

import { useTranslation } from "react-i18next";
import { HomeIcon } from "../HomeIcons";
import type { HomeIconName } from "../types";

const workflowItems: Array<{
  icon: HomeIconName;
  titleKey: string;
  title: string;
  descriptionKey: string;
  description: string;
}> = [
  {
    icon: "upload",
    titleKey: "home.workflowStrip.upload.title",
    title: "Upload CV & JD",
    descriptionKey: "home.workflowStrip.upload.description",
    description: "Upload your CV and paste the job description.",
  },
  {
    icon: "spark",
    titleKey: "home.workflowStrip.ai.title",
    title: "AI Analysis",
    descriptionKey: "home.workflowStrip.ai.description",
    description: "Our AI analyzes and compares both in seconds.",
  },
  {
    icon: "target",
    titleKey: "home.workflowStrip.results.title",
    title: "Get Results",
    descriptionKey: "home.workflowStrip.results.description",
    description: "See your match score, gaps and suggestions.",
  },
  {
    icon: "magic",
    titleKey: "home.workflowStrip.improve.title",
    title: "Improve CV",
    descriptionKey: "home.workflowStrip.improve.description",
    description: "Apply suggestions and create a better CV.",
  },
  {
    icon: "check",
    titleKey: "home.workflowStrip.hired.title",
    title: "Get Hired",
    descriptionKey: "home.workflowStrip.hired.description",
    description: "Increase your chances and get more interviews.",
  },
];

export function FeatureStrip() {
  const { t } = useTranslation("app");

  return (
    <section className="bg-[var(--home-section-bg)] px-5 py-10 text-[var(--home-text)] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1320px]">
        <div className="text-center">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-[var(--home-accent)]">
            {t("home.workflowStrip.eyebrow", {
              defaultValue: "How it works",
            })}
          </p>

          <h2 className="mt-2 text-3xl font-black tracking-[-0.045em] text-[var(--home-text)] sm:text-4xl">
            {t("home.workflowStrip.title", {
              defaultValue: "Simple steps to improve your CV",
            })}
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-[var(--home-muted)]">
            {t("home.workflowStrip.description", {
              defaultValue:
                "Upload your CV and job description, get your score, then improve before applying.",
            })}
          </p>
        </div>

        <div className="mt-10 rounded-[24px] border border-[color:var(--home-border)] bg-[var(--home-card)] px-4 py-8 shadow-[var(--home-shadow)] sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-5 md:gap-4">
            {workflowItems.map((item, index) => (
              <StepItem
                key={item.titleKey}
                index={index}
                isLast={index === workflowItems.length - 1}
                item={item}
              />
            ))}
          </div>
        </div>

        <div className="mt-7 text-center">
          <p className="text-lg font-black tracking-[-0.025em] text-[var(--home-text)]">
            {t("home.workflowStrip.trusted", {
              defaultValue: "Built for job seekers who want a better CV",
            })}
          </p>
        </div>
      </div>
    </section>
  );
}

function StepItem({
  item,
  index,
  isLast,
}: {
  item: (typeof workflowItems)[number];
  index: number;
  isLast: boolean;
}) {
  const { t } = useTranslation("app");

  return (
    <div className="relative text-center">
      {!isLast ? (
        <div className="pointer-events-none absolute start-[62%] top-[34px] hidden w-[76%] items-center md:flex">
          <span className="h-px flex-1 border-t border-dashed border-[color:var(--home-border-strong)]" />
          <span className="ms-2 text-[var(--home-muted)]">→</span>
        </div>
      ) : null}

      <div className="relative mx-auto flex w-fit items-center justify-center">
        <span className="absolute -start-5 -top-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--home-accent-soft)] text-xs font-black text-[var(--home-accent)]">
          {index + 1}
        </span>

        <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[var(--home-accent-soft)] text-[var(--home-accent)] shadow-[0_12px_28px_rgba(255,95,114,0.12)]">
          <HomeIcon name={item.icon} className="h-7 w-7" />
        </span>
      </div>

      <h3 className="mt-5 text-base font-black text-[var(--home-text)]">
        {t(item.titleKey, { defaultValue: item.title })}
      </h3>

      <p className="mx-auto mt-2 max-w-[190px] text-sm leading-6 text-[var(--home-muted)]">
        {t(item.descriptionKey, { defaultValue: item.description })}
      </p>
    </div>
  );
}
