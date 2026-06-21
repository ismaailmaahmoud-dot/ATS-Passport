"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ProductButton } from "@/components/product/shared/ProductButton";
import { ProductCard } from "@/components/product/shared/ProductCard";
import { ProductIconBadge } from "@/components/product/shared/ProductIconBadge";
import { CheckCircleIcon, FileTextIcon } from "@/components/icons/AnalyzeIcons";
import { sampleJobs } from "@/components/analyze/data";
import type { SampleJob } from "@/components/analyze/types";

type JobDescriptionCardProps = {
  jdText: string;
  onJdChange: (value: string) => void;
};

type JdStatus = "empty" | "extracting" | "ready";

export function JobDescriptionCard({
  jdText,
  onJdChange,
}: JobDescriptionCardProps) {
  const { t } = useTranslation("app");
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);

  const [status, setStatus] = useState<JdStatus>("empty");
  const [selectedRole, setSelectedRole] = useState(sampleJobs[0].role);
  const [isSampleOpen, setIsSampleOpen] = useState(false);

  const hasEnoughText = jdText.trim().length > 40;
  const isExtracting = status === "extracting";
  const isReady = status === "ready";

  const selectedSample = useMemo(() => {
    return (
      sampleJobs.find((sample) => sample.role === selectedRole) || sampleJobs[0]
    );
  }, [selectedRole]);

  function clearTimers() {
    timersRef.current.forEach((timer) => clearTimeout(timer));
    timersRef.current = [];
  }

  function startExtraction(nextText: string) {
    clearTimers();

    if (nextText.trim().length <= 40) {
      setStatus("empty");
      return;
    }

    setStatus("extracting");

    timersRef.current = [
      setTimeout(() => {
        setStatus("ready");
      }, 750),
    ];
  }

  function handleTextChange(value: string) {
    onJdChange(value);
    startExtraction(value);
  }

  function handleSampleSelect(sample: SampleJob) {
    setSelectedRole(sample.role);
    onJdChange(sample.text);
    startExtraction(sample.text);
    setIsSampleOpen(false);
  }

  function handleClear() {
    clearTimers();
    onJdChange("");
    setStatus("empty");
  }

  function getSampleTranslationKey(role: string) {
    return role
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ".")
      .replace(/^\.+|\.+$/g, "");
  }

  function getSampleRole(sample: SampleJob) {
    const sampleKey = getSampleTranslationKey(sample.role);

    return t(`analyze.jd.samples.${sampleKey}.role`, {
      defaultValue: sample.role,
    });
  }

  function getSampleText(sample: SampleJob) {
    const sampleKey = getSampleTranslationKey(sample.role);

    return t(`analyze.jd.samples.${sampleKey}.text`, {
      defaultValue: sample.text,
    });
  }

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  function getStatusText() {
    if (isExtracting) {
      return t("analyze.jd.status.reading", {
        defaultValue: "Reading job description...",
      });
    }

    if (isReady) {
      return t("analyze.jd.status.ready", {
        defaultValue: "Job description ready",
      });
    }

    return t("analyze.jd.status.waiting", {
      defaultValue: "Waiting for job description",
    });
  }

  return (
    <ProductCard className="relative p-4 sm:p-5">
      <div className="flex flex-col gap-3 border-b border-[color:var(--analyze-border)] pb-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3 text-start">
          <ProductIconBadge tone="rose" size="md">
            <span className="text-[13px] font-semibold">2</span>
          </ProductIconBadge>

          <div>
            <h2 className="ats-card-title text-[18px] text-[color:var(--analyze-text)]">
              {t("analyze.jd.title", {
                defaultValue: "Job description",
              })}
            </h2>

            <p className="mt-1.5 max-w-2xl text-[12.5px] font-medium leading-5 text-[color:var(--analyze-muted)]">
              {t("analyze.jd.description", {
                defaultValue: "Paste the job description or use a sample.",
              })}
            </p>
          </div>
        </div>

        <StatusPill
          isExtracting={isExtracting}
          isReady={isReady}
          label={getStatusText()}
        />
      </div>

      <div className="grid gap-4 pt-4 xl:grid-cols-[minmax(0,1fr)_300px]">
        <div className="text-start">
          <div className="mb-2 flex items-center justify-between gap-3">
            <label
              htmlFor="job-description"
              className="block text-[12.5px] font-semibold text-[color:var(--analyze-text)]"
            >
              {t("analyze.jd.pasteLabel", {
                defaultValue: "Paste job description",
              })}
            </label>

            {jdText ? (
              <button
                type="button"
                onClick={handleClear}
                className="rounded-[9px] border border-[color:var(--analyze-border)] bg-[var(--analyze-card-soft)] px-3 py-1.5 text-[11.5px] font-semibold text-[color:var(--analyze-muted)] transition hover:border-[color:var(--analyze-accent)] hover:bg-[var(--analyze-accent-soft)] hover:text-[color:var(--analyze-accent-strong)]"
              >
                {t("analyze.jd.clear", {
                  defaultValue: "Clear",
                })}
              </button>
            ) : null}
          </div>

          <textarea
            id="job-description"
            value={jdText}
            onChange={(event) => handleTextChange(event.target.value)}
            placeholder={t("analyze.jd.placeholder", {
              defaultValue:
                "Paste responsibilities, requirements, qualifications, and preferred skills here...",
            })}
            className="min-h-[176px] w-full resize-none rounded-[12px] border border-[color:var(--analyze-border)] bg-[var(--analyze-input)] px-4 py-3 text-[12.8px] font-medium leading-6 text-[color:var(--analyze-text)] outline-none transition placeholder:text-[color:var(--analyze-soft-muted)] focus:border-[color:var(--analyze-accent)] focus:bg-[var(--analyze-input-focus)] focus:ring-4 focus:ring-[color:var(--analyze-accent-soft)]"
          />

          <div className="mt-2.5 flex items-center justify-between gap-3">
            <span className="text-[11.5px] font-medium text-[color:var(--analyze-muted)]">
              {t("analyze.jd.characterCount", {
                defaultValue: "{{count}}/10,000",
                count: jdText.length,
              })}
            </span>

            <span
              className={`text-[11.5px] font-semibold ${
                hasEnoughText
                  ? "text-emerald-500"
                  : "text-[color:var(--analyze-soft-muted)]"
              }`}
            >
              {hasEnoughText
                ? t("analyze.jd.enough", {
                    defaultValue: "Enough details",
                  })
                : t("analyze.jd.addMore", {
                    defaultValue: "Add more details",
                  })}
            </span>
          </div>
        </div>

        <aside className="text-start">
          <p className="mb-2 text-[12.5px] font-semibold text-[color:var(--analyze-text)]">
            {t("analyze.jd.sampleLabel", {
              defaultValue: "Use a sample job description",
            })}
          </p>

          <div className="relative">
            <button
              type="button"
              onClick={() => setIsSampleOpen((current) => !current)}
              className="flex h-10 w-full items-center justify-between gap-3 rounded-[10px] border border-[color:var(--analyze-border)] bg-[var(--analyze-input)] px-3.5 text-[12.5px] font-semibold text-[color:var(--analyze-text)] transition hover:border-[color:var(--analyze-accent)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[color:var(--analyze-accent-soft)]"
            >
              <span className="truncate">{getSampleRole(selectedSample)}</span>
              <span
                className={`text-[color:var(--analyze-muted)] transition ${
                  isSampleOpen ? "rotate-180" : ""
                }`}
              >
                ▾
              </span>
            </button>

            {isSampleOpen ? (
              <div className="absolute start-0 top-[calc(100%+8px)] z-[80] w-full overflow-hidden rounded-[14px] border border-[color:var(--analyze-border)] bg-[var(--analyze-card)] p-1.5 shadow-[0_18px_40px_rgba(15,23,42,0.16)]">
                {sampleJobs.map((sample) => {
                  const isSelected = selectedRole === sample.role;

                  return (
                    <button
                      key={sample.role}
                      type="button"
                      onClick={() => handleSampleSelect(sample)}
                      className={`flex w-full items-center justify-between gap-3 rounded-[10px] px-3 py-2.5 text-start text-[12.5px] font-semibold transition ${
                        isSelected
                          ? "bg-[var(--analyze-accent-soft)] text-[color:var(--analyze-accent-strong)]"
                          : "text-[color:var(--analyze-muted)] hover:bg-[var(--analyze-card-soft)] hover:text-[color:var(--analyze-text)]"
                      }`}
                    >
                      <span>{getSampleRole(sample)}</span>

                      {isSelected ? (
                        <CheckCircleIcon className="h-4 w-4 shrink-0" />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>

          <div className="mt-3 rounded-[12px] border border-[color:var(--analyze-border)] bg-[var(--analyze-card-soft)] p-3.5">
            <div className="flex items-start gap-3">
              <ProductIconBadge tone="rose" size="sm">
                <FileTextIcon className="h-4 w-4" />
              </ProductIconBadge>

              <div>
                <p className="text-[12.5px] font-semibold text-[color:var(--analyze-text)]">
                  {t("analyze.jd.sampleTipTitle", {
                    defaultValue: "Demo helper",
                  })}
                </p>

                <p className="mt-1 text-[11.5px] font-medium leading-5 text-[color:var(--analyze-muted)]">
                  {t("analyze.jd.sampleTipText", {
                    defaultValue:
                      "Use a sample if you want to test the analysis flow quickly.",
                  })}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-3 rounded-[12px] border border-[color:var(--analyze-border)] bg-[var(--analyze-card-soft)] p-3.5">
            <p className="text-[12.5px] font-semibold text-[color:var(--analyze-text)]">
              {getSampleRole(selectedSample)}
            </p>

            <p className="mt-2 line-clamp-4 text-[11.5px] font-medium leading-5 text-[color:var(--analyze-muted)]">
              {getSampleText(selectedSample)}
            </p>

            <ProductButton
              type="button"
              variant="primary"
              size="sm"
              className="mt-3 w-full"
              onClick={() => handleSampleSelect(selectedSample)}
            >
              {t("analyze.jd.useSelectedSample", {
                defaultValue: "Use this sample",
              })}
            </ProductButton>
          </div>
        </aside>
      </div>
    </ProductCard>
  );
}

function StatusPill({
  isExtracting,
  isReady,
  label,
}: {
  isExtracting: boolean;
  isReady: boolean;
  label: string;
}) {
  return (
    <div className="inline-flex w-fit items-center gap-2 rounded-[999px] border border-[color:var(--analyze-border)] bg-[var(--analyze-card-soft)] px-3 py-1.5 text-[11.5px] font-semibold text-[color:var(--analyze-muted)]">
      <span
        className={`h-2 w-2 rounded-full ${
          isExtracting
            ? "animate-pulse bg-[var(--analyze-accent)]"
            : isReady
              ? "bg-emerald-500"
              : "bg-[var(--analyze-soft-muted)]"
        }`}
      />
      {label}
    </div>
  );
}
