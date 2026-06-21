"use client";

import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import {
  AlertTriangleIcon,
  CheckCircleIcon,
  KeywordsIcon,
  LightbulbIcon,
  LockIcon,
  SparklesIcon,
  TrendUpIcon,
} from "@/components/icons/AnalyzeIcons";

type AnalysisStatus = "idle" | "analyzing" | "done";

type AnalysisPreviewPanelProps = {
  hasFile: boolean;
  hasJobDescription: boolean;
  cvProcessingStep: number;
  cvProcessingProgress: number;
  analysisStatus: AnalysisStatus;
  analysisProgress: number;
  analysisRevealCount: number;
};

const sidebarCardClass =
  "rounded-[16px] border border-[color:var(--analyze-border)] bg-[var(--analyze-card)] p-5 shadow-[0_2px_16px_rgba(15,23,42,0.045),0_0_0_0.5px_rgba(15,23,42,0.03)]";

const sectionTitleClass =
  "text-start text-[15px] font-semibold leading-5 tracking-[-0.015em] text-[color:var(--analyze-text)]";

const sectionTextClass =
  "mt-1 text-start text-sm leading-6 text-[color:var(--analyze-muted)]";

const itemTitleClass =
  "text-sm font-semibold leading-5 tracking-[-0.01em] text-[color:var(--analyze-text)]";

const itemDescriptionClass =
  "mt-0.5 text-xs font-medium leading-5 text-[color:var(--analyze-muted)]";

export function AnalysisPreviewPanel({
  hasFile,
  hasJobDescription,
  cvProcessingStep,
  cvProcessingProgress,
  analysisStatus,
  analysisProgress,
  analysisRevealCount,
}: AnalysisPreviewPanelProps) {
  const { t } = useTranslation("app");

  const isCvProcessing =
    hasFile && cvProcessingStep >= 0 && cvProcessingStep < 3;
  const isCvReady = hasFile && cvProcessingStep === 3;
  const isAnalysisRunning = analysisStatus === "analyzing";
  const isAnalysisDone = analysisStatus === "done";
  const isReadyToStart = isCvReady && hasJobDescription;

  const prerequisiteItems = [
    {
      label: "Upload CV",
      done: hasFile,
    },
    {
      label: "CV parsing complete",
      done: isCvReady,
    },
    {
      label: "Add job description",
      done: hasJobDescription,
    },
  ];

  const completedPrerequisites = prerequisiteItems.filter(
    (item) => item.done,
  ).length;

  const setupProgress = Math.round(
    (completedPrerequisites / prerequisiteItems.length) * 100,
  );

  const ringProgress = isAnalysisDone
    ? 100
    : isAnalysisRunning
      ? analysisProgress
      : isCvProcessing
        ? Math.max(setupProgress, Math.min(cvProcessingProgress, 66))
        : setupProgress;

  const statusRows = [
    {
      label: "Upload CV",
      meta: hasFile ? "Completed" : "Pending",
      state: hasFile ? "done" : "pending",
    },
    {
      label: "CV parsing",
      meta: isCvReady
        ? "Completed"
        : isCvProcessing
          ? "In progress"
          : "Pending",
      state: isCvReady ? "done" : isCvProcessing ? "active" : "pending",
    },
    {
      label: "Job description",
      meta: hasJobDescription ? "Completed" : "Pending",
      state: hasJobDescription ? "done" : "pending",
    },
    {
      label: "AI analysis",
      meta: isAnalysisDone
        ? "Completed"
        : isAnalysisRunning
          ? "In progress"
          : "Pending",
      state: isAnalysisDone ? "done" : isAnalysisRunning ? "active" : "pending",
    },
  ] as const;

  const previewItems = [
    {
      icon: <TrendUpIcon className="h-4 w-4" />,
      title: "Overall match score",
      description: "See your fit with the job",
      tone: "green" as const,
    },
    {
      icon: <SparklesIcon className="h-4 w-4" />,
      title: "Strengths",
      description: "Your top skills and advantages",
      tone: "violet" as const,
    },
    {
      icon: <AlertTriangleIcon className="h-4 w-4" />,
      title: "Missing skills",
      description: "Skills you need to improve",
      tone: "orange" as const,
    },
    {
      icon: <KeywordsIcon className="h-4 w-4" />,
      title: "Keyword analysis",
      description: "Important keywords & gaps",
      tone: "blue" as const,
    },
    {
      icon: <LightbulbIcon className="h-4 w-4" />,
      title: "Actionable recommendations",
      description: "Practical steps to improve",
      tone: "yellow" as const,
    },
  ];

  function getProgressTitle() {
    if (isAnalysisDone) return "Analysis complete";
    if (isAnalysisRunning) return "Running AI analysis";
    if (isReadyToStart) return "Ready to analyze";
    return "Setup progress";
  }

  function getProgressText() {
    if (isAnalysisDone) {
      return "Your report is ready. Review your score, gaps, and recommendations.";
    }

    if (isAnalysisRunning) {
      return "We’re comparing your CV with the job description.";
    }

    return "Complete the steps to unlock the full AI analysis.";
  }

  return (
    <aside className="space-y-4 lg:sticky lg:top-24">
      <AnalyzeCreditsCard />

      <section className={sidebarCardClass}>
        <div className="text-start">
          <p className={sectionTitleClass}>{getProgressTitle()}</p>
          <p className={sectionTextClass}>{getProgressText()}</p>
        </div>

        <div className="mt-6 flex justify-center">
          <ProgressRing
            value={ringProgress}
            isLoading={isAnalysisRunning || isCvProcessing}
          />
        </div>

        <div className="mt-6 space-y-3.5">
          {statusRows.map((row) => (
            <StatusRow
              key={row.label}
              label={row.label}
              meta={row.meta}
              state={row.state}
            />
          ))}
        </div>
      </section>

      <section className={sidebarCardClass}>
        <p className={sectionTitleClass}>
          {t("analyze.preview.title", {
            defaultValue: "What you’ll get",
          })}
        </p>

        <p className={sectionTextClass}>
          {isAnalysisDone
            ? "Your generated analysis report includes:"
            : "After the analysis, you’ll receive:"}
        </p>

        <div className="mt-5 space-y-3">
          {previewItems.map((item, index) => {
            const isLoadingVisible =
              isAnalysisRunning && analysisRevealCount > index;

            return (
              <PreviewItem
                key={item.title}
                icon={item.icon}
                title={item.title}
                description={item.description}
                tone={item.tone}
                loading={isLoadingVisible}
                active={isAnalysisDone || isLoadingVisible}
              />
            );
          })}
        </div>
      </section>

      <section className={sidebarCardClass}>
        <p className={sectionTitleClass}>Tips for better results</p>

        <div className="mt-5 space-y-4">
          <TipItem
            icon={<LockIcon className="h-4 w-4" />}
            title="Use an updated CV"
            description="Keep your experience and skills up to date"
            tone="slate"
          />

          <TipItem
            icon={<KeywordsIcon className="h-4 w-4" />}
            title="Use the exact job description"
            description="Copy the full JD for best accuracy"
            tone="violet"
          />

          <TipItem
            icon={<CheckCircleIcon className="h-4 w-4" />}
            title="Tailor your CV"
            description="Adjust your CV to match the job requirements"
            tone="green"
          />
        </div>
      </section>

      <section className={sidebarCardClass}>
        <p className={sectionTitleClass}>Need help?</p>
        <p className={sectionTextClass}>Check our guide or contact support.</p>

        <button
          type="button"
          className="mt-4 text-sm font-semibold text-[color:var(--analyze-accent-strong)] transition hover:opacity-80"
        >
          View help center →
        </button>
      </section>
    </aside>
  );
}

function AnalyzeCreditsCard() {
  const { t } = useTranslation("app");

  return (
    <section className="select-none rounded-[16px] border border-[color:var(--analyze-border)] bg-[var(--analyze-card)] px-5 py-5 shadow-[0_2px_16px_rgba(15,23,42,0.055),0_0_0_0.5px_rgba(15,23,42,0.03)]">
      <p className="text-start text-[12px] font-semibold leading-none tracking-[-0.01em] text-[color:var(--analyze-soft-muted)]">
        {t("analyze.credits.label", {
          defaultValue: "Analyses left",
        })}
      </p>

      <div className="mt-4 flex items-center justify-between gap-5">
        <div className="flex min-w-0 items-end gap-2.5">
          <span className="text-[38px] font-bold leading-none tracking-[-0.04em] text-[color:var(--analyze-text)]">
            2
          </span>

          <span className="pb-1 whitespace-nowrap text-[13px] font-medium leading-none text-[color:var(--analyze-muted)]">
            {t("analyze.credits.meta", {
              defaultValue: "of 3 this month",
            })}
          </span>
        </div>

        <button
          type="button"
          className="inline-flex h-[40px] min-w-[108px] items-center justify-center rounded-[12px] bg-[var(--analyze-accent-soft)] px-5 text-[13.5px] font-semibold text-[color:var(--analyze-accent-strong)] transition hover:opacity-85"
        >
          {t("analyze.credits.upgrade", {
            defaultValue: "Upgrade",
          })}
        </button>
      </div>
    </section>
  );
}

function ProgressRing({
  value,
  isLoading,
}: {
  value: number;
  isLoading: boolean;
}) {
  const safeValue = Math.max(0, Math.min(value, 100));

  return (
    <div
      className={`relative flex h-32 w-32 items-center justify-center rounded-full ${
        isLoading ? "animate-pulse" : ""
      }`}
      style={{
        background: `conic-gradient(var(--analyze-accent) 0 ${safeValue}%, var(--analyze-card-soft) ${safeValue}% 100%)`,
      }}
    >
      <div className="flex h-[92px] w-[92px] items-center justify-center rounded-full bg-[var(--analyze-card)]">
        <span className="text-[28px] font-bold tracking-[-0.04em] text-[color:var(--analyze-text)]">
          {safeValue}%
        </span>
      </div>
    </div>
  );
}

function StatusRow({
  label,
  meta,
  state,
}: {
  label: string;
  meta: string;
  state: "done" | "active" | "pending";
}) {
  const isDone = state === "done";
  const isActive = state === "active";

  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex min-w-0 items-center gap-3">
        {isDone ? (
          <CheckCircleIcon className="h-5 w-5 shrink-0 text-emerald-500" />
        ) : isActive ? (
          <span className="h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-[color:var(--analyze-accent)] border-t-transparent" />
        ) : (
          <span className="h-5 w-5 shrink-0 rounded-full border border-[color:var(--analyze-border-strong)]" />
        )}

        <span
          className={`min-w-0 text-sm font-semibold ${
            isDone
              ? "text-[color:var(--analyze-text)]"
              : isActive
                ? "text-[color:var(--analyze-accent-strong)]"
                : "text-[color:var(--analyze-muted)]"
          }`}
        >
          {label}
        </span>
      </div>

      <span
        className={`shrink-0 text-xs font-semibold ${
          isDone
            ? "text-emerald-500"
            : isActive
              ? "text-[color:var(--analyze-accent-strong)]"
              : "text-[color:var(--analyze-soft-muted)]"
        }`}
      >
        {meta}
      </span>
    </div>
  );
}

function PreviewItem({
  icon,
  title,
  description,
  tone,
  loading,
  active,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  tone: "green" | "violet" | "orange" | "blue" | "yellow";
  loading?: boolean;
  active?: boolean;
}) {
  const toneClasses = {
    green: "bg-emerald-500/10 text-emerald-500",
    violet: "bg-violet-500/10 text-violet-500",
    orange: "bg-orange-500/10 text-orange-500",
    blue: "bg-sky-500/10 text-sky-500",
    yellow: "bg-amber-500/10 text-amber-500",
  };

  return (
    <div
      className={`flex items-start gap-3 rounded-[14px] p-2.5 transition ${
        loading ? "animate-pulse" : ""
      } ${active ? "bg-[var(--analyze-card-soft)]" : ""}`}
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] ${toneClasses[tone]}`}
      >
        {icon}
      </span>

      <div className="min-w-0 flex-1 text-start">
        <p className={itemTitleClass}>{title}</p>
        <p className={itemDescriptionClass}>{description}</p>
      </div>
    </div>
  );
}

function TipItem({
  icon,
  title,
  description,
  tone,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  tone: "slate" | "violet" | "green";
}) {
  const toneClasses = {
    slate: "bg-slate-500/10 text-[color:var(--analyze-muted)]",
    violet: "bg-violet-500/10 text-violet-500",
    green: "bg-emerald-500/10 text-emerald-500",
  };

  return (
    <div className="flex items-start gap-3">
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] ${toneClasses[tone]}`}
      >
        {icon}
      </span>

      <div className="min-w-0 text-start">
        <p className={itemTitleClass}>{title}</p>
        <p className={itemDescriptionClass}>{description}</p>
      </div>
    </div>
  );
}
