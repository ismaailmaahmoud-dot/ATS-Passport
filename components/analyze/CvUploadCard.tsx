"use client";

import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import type { UploadedCvFile } from "@/components/analyze/types";
import {
  CheckCircleIcon,
  FileTextIcon,
  LockIcon,
  UploadCloudIcon,
} from "@/components/icons/AnalyzeIcons";

type CvUploadCardProps = {
  file: UploadedCvFile | null;
  onFileSelect: (file: File) => void;
  onRemoveFile: () => void;
  processingStep: number;
  processingProgress: number;
};

const parsingSteps = ["parse", "extract", "content", "ready"] as const;

const allowedExtensions = ["pdf", "doc", "docx"];
const maxFileSize = 10 * 1024 * 1024;

export function CvUploadCard({
  file,
  onFileSelect,
  onRemoveFile,
  processingStep,
  processingProgress,
}: CvUploadCardProps) {
  const { t } = useTranslation("app");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [error, setError] = useState("");
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const hasFile = Boolean(file);
  const isProcessing = hasFile && processingStep >= 0 && processingStep < 3;
  const isReady = hasFile && processingStep === 3;

  const detectedSections = [
    {
      key: "analyze.upload.preview.sections.contact",
      defaultValue: "Contact Information",
    },
    {
      key: "analyze.upload.preview.sections.summary",
      defaultValue: "Professional Summary",
    },
    {
      key: "analyze.upload.preview.sections.experience",
      defaultValue: "Work Experience",
    },
    {
      key: "analyze.upload.preview.sections.skills",
      defaultValue: "Skills",
    },
    {
      key: "analyze.upload.preview.sections.education",
      defaultValue: "Education",
    },
    {
      key: "analyze.upload.preview.sections.projects",
      defaultValue: "Projects",
    },
  ];

  function openFilePicker() {
    inputRef.current?.click();
  }

  function resetInputValue() {
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  function validateFile(nextFile: File) {
    const extension = getFileExtension(nextFile.name);

    if (!allowedExtensions.includes(extension)) {
      return t("analyze.upload.errors.unsupportedType", {
        defaultValue: "Only PDF, DOC, or DOCX files are supported.",
      });
    }

    if (nextFile.size > maxFileSize) {
      return t("analyze.upload.errors.maxSize", {
        defaultValue: "Maximum file size is 10MB.",
      });
    }

    return "";
  }

  function handleFile(nextFile: File | undefined) {
    if (!nextFile) return;

    const validationError = validateFile(nextFile);

    if (validationError) {
      setError(validationError);
      resetInputValue();
      return;
    }

    setError("");
    onFileSelect(nextFile);
  }

  function handleRemove() {
    setError("");
    setIsPreviewOpen(false);
    resetInputValue();
    onRemoveFile();
  }

  function getStatusText() {
    if (!hasFile) {
      return t("analyze.upload.status.waiting", {
        defaultValue: "Waiting for file",
      });
    }

    if (processingStep === 0) {
      return t("analyze.upload.status.parsing", {
        defaultValue: "Parsing CV...",
      });
    }

    if (processingStep === 1) {
      return t("analyze.upload.status.extracting", {
        defaultValue: "Extracting sections...",
      });
    }

    if (processingStep === 2) {
      return t("analyze.upload.status.analyzing", {
        defaultValue: "Analyzing content...",
      });
    }

    return t("analyze.upload.status.ready", {
      defaultValue: "Ready for analysis",
    });
  }

  function getParsingStepLabel(step: (typeof parsingSteps)[number]) {
    const stepLabels: Record<(typeof parsingSteps)[number], string> = {
      parse: t("analyze.upload.steps.parse", {
        defaultValue: "Parse CV file",
      }),
      extract: t("analyze.upload.steps.extract", {
        defaultValue: "Extract sections",
      }),
      content: t("analyze.upload.steps.content", {
        defaultValue: "Analyze content",
      }),
      ready: t("analyze.upload.steps.ready", {
        defaultValue: "Ready for analysis",
      }),
    };

    return stepLabels[step];
  }

  return (
    <>
      <section className="overflow-hidden rounded-[16px] border border-[color:var(--analyze-border)] bg-[var(--analyze-card)] shadow-[0_2px_16px_rgba(15,23,42,0.045),0_0_0_0.5px_rgba(15,23,42,0.03)]">
        <div className="border-b border-[color:var(--analyze-border)] px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3 text-start">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--analyze-accent-soft)] text-sm font-semibold text-[color:var(--analyze-accent-strong)]">
                1
              </span>

              <div>
                <h2 className="text-xl font-semibold tracking-[-0.02em] text-[color:var(--analyze-text)]">
                  {t("analyze.upload.title", {
                    defaultValue: "Upload your CV",
                  })}
                </h2>

                <p className="mt-1 max-w-2xl text-sm leading-6 text-[color:var(--analyze-muted)]">
                  {t("analyze.upload.description", {
                    defaultValue:
                      "We’ll parse your CV and extract key information.",
                  })}
                </p>
              </div>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[color:var(--analyze-border)] bg-[var(--analyze-card-soft)] px-3 py-2 text-xs font-semibold text-[color:var(--analyze-muted)] shadow-[0_2px_10px_rgba(15,23,42,0.025)]">
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  isProcessing
                    ? "animate-pulse bg-[var(--analyze-accent)]"
                    : isReady
                      ? "bg-emerald-500"
                      : "bg-[var(--analyze-soft-muted)]"
                }`}
              />

              {getStatusText()}
            </div>
          </div>
        </div>

        <div className="grid gap-4 p-4 sm:p-5 xl:grid-cols-[1.08fr_0.92fr]">
          <button
            type="button"
            onClick={openFilePicker}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              handleFile(event.dataTransfer.files[0]);
            }}
            className="group relative min-h-[215px] overflow-hidden rounded-[16px] border border-dashed border-[color:var(--analyze-accent)] bg-[var(--analyze-card-soft)] p-5 text-center transition hover:border-[color:var(--analyze-accent-strong)] hover:bg-[var(--analyze-card-strong)] focus:outline-none focus-visible:border-[color:var(--analyze-accent-strong)] focus-visible:ring-4 focus-visible:ring-[color:var(--analyze-accent-soft)]"
          >
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,.doc,.docx"
              className="hidden"
              onChange={(event) => handleFile(event.target.files?.[0])}
            />

            <div className="pointer-events-none absolute inset-0 opacity-60">
              <div className="absolute start-10 top-10 h-20 w-20 rounded-full bg-[var(--analyze-card)] blur-2xl" />
              <div className="absolute bottom-8 end-10 h-24 w-24 rounded-full bg-[var(--analyze-accent-soft)] blur-2xl" />
            </div>

            <div className="relative z-10 flex min-h-[175px] flex-col items-center justify-center">
              <span
                className={`flex h-16 w-16 items-center justify-center rounded-full border border-[color:var(--analyze-border)] bg-[var(--analyze-card)] text-[color:var(--analyze-accent-strong)] shadow-[0_8px_20px_rgba(217,75,95,0.08)] transition group-hover:scale-105 ${
                  isProcessing ? "animate-pulse" : ""
                }`}
              >
                <UploadCloudIcon className="h-8 w-8" />
              </span>

              <p className="mt-5 text-lg font-semibold tracking-[-0.01em] text-[color:var(--analyze-text)]">
                {t("analyze.upload.dropTitle", {
                  defaultValue: "Drag & drop your CV here",
                })}
              </p>

              <p className="mt-2 text-sm font-medium text-[color:var(--analyze-muted)]">
                {t("analyze.upload.or", {
                  defaultValue: "or",
                })}
              </p>

              <span className="mt-4 inline-flex h-[42px] items-center rounded-[12px] border border-[color:var(--analyze-border)] bg-[var(--analyze-card)] px-7 text-sm font-semibold text-[color:var(--analyze-accent-strong)] shadow-[0_4px_14px_rgba(15,23,42,0.045)] transition group-hover:border-[color:var(--analyze-accent)] group-hover:bg-[var(--analyze-accent-soft)]">
                {t("analyze.upload.choose", {
                  defaultValue: "Choose file",
                })}
              </span>

              <p className="mt-4 text-xs font-semibold text-[color:var(--analyze-muted)]">
                {t("analyze.upload.meta", {
                  defaultValue: "PDF, DOCX, DOC • Max 10MB",
                })}
              </p>

              {error ? (
                <p className="mt-4 rounded-[12px] border border-rose-500/25 bg-rose-500/10 px-4 py-2 text-sm font-semibold text-rose-500">
                  {error}
                </p>
              ) : null}
            </div>
          </button>

          <div className="min-h-[215px] rounded-[16px] border border-[color:var(--analyze-border)] bg-[var(--analyze-card)] p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 items-start gap-3">
                <FileFormatIcon fileName={file?.name} active={hasFile} />

                <div className="min-w-0 text-start">
                  <p className="truncate text-sm font-semibold text-[color:var(--analyze-text)]">
                    {file?.name ||
                      t("analyze.upload.filePlaceholder", {
                        defaultValue: "No CV uploaded yet",
                      })}
                  </p>

                  <p
                    className={`mt-1 text-xs font-semibold ${
                      isReady
                        ? "text-emerald-500"
                        : isProcessing
                          ? "text-[color:var(--analyze-accent-strong)]"
                          : "text-[color:var(--analyze-soft-muted)]"
                    }`}
                  >
                    {hasFile ? formatFileSize(file!.size) : getStatusText()}
                  </p>
                </div>
              </div>

              {isReady ? (
                <CheckCircleIcon className="h-6 w-6 shrink-0 text-emerald-500" />
              ) : isProcessing ? (
                <span className="h-6 w-6 shrink-0 animate-spin rounded-full border-2 border-[color:var(--analyze-accent)] border-t-transparent" />
              ) : (
                <span className="h-5 w-5 shrink-0 rounded-full border border-[color:var(--analyze-border-strong)]" />
              )}
            </div>

            <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-[var(--analyze-card-soft)]">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isReady ? "bg-emerald-500" : "bg-[var(--analyze-accent)]"
                }`}
                style={{ width: `${processingProgress}%` }}
              />
            </div>

            <div className="mt-6 space-y-3.5">
              {parsingSteps.map((step, index) => {
                const label = getParsingStepLabel(step);

                const isDone =
                  (processingStep > index && index < 3) ||
                  (processingStep === 3 && index <= 3);

                const isActive =
                  (processingStep === 0 && index === 0) ||
                  (processingStep === 1 && index === 1) ||
                  (processingStep === 2 && index === 2);

                return (
                  <div
                    key={step}
                    className="flex items-center justify-between gap-4 text-sm"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isDone
                            ? "bg-emerald-500"
                            : isActive
                              ? "bg-[var(--analyze-accent)]"
                              : "bg-[var(--analyze-soft-muted)]"
                        }`}
                      />

                      <span
                        className={`font-semibold ${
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

                    {isDone ? (
                      <CheckCircleIcon className="h-5 w-5 text-emerald-500" />
                    ) : isActive ? (
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-[color:var(--analyze-accent)] border-t-transparent" />
                    ) : (
                      <span className="h-5 w-5 rounded-full border border-[color:var(--analyze-border-strong)]" />
                    )}
                  </div>
                );
              })}
            </div>

            {hasFile ? (
              <div className="mt-5 grid gap-2 sm:grid-cols-[1fr_0.85fr_0.9fr]">
                <button
                  type="button"
                  onClick={openFilePicker}
                  className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[12px] border border-[color:var(--analyze-border)] bg-[var(--analyze-card-soft)] px-3 text-sm font-semibold text-[color:var(--analyze-text)] transition hover:border-[color:var(--analyze-accent)] hover:bg-[var(--analyze-accent-soft)] hover:text-[color:var(--analyze-accent-strong)]"
                >
                  {t("analyze.upload.actions.replace", {
                    defaultValue: "Replace file",
                  })}
                </button>

                <button
                  type="button"
                  onClick={handleRemove}
                  className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[12px] border border-[color:var(--analyze-border)] bg-[var(--analyze-card-soft)] px-3 text-sm font-semibold text-[color:var(--analyze-muted)] transition hover:border-rose-500/30 hover:bg-rose-500/10 hover:text-rose-500"
                >
                  {t("analyze.upload.actions.remove", {
                    defaultValue: "Remove",
                  })}
                </button>

                <button
                  type="button"
                  disabled={!isReady}
                  onClick={() => setIsPreviewOpen(true)}
                  className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[12px] bg-[var(--analyze-text)] px-3 text-sm font-semibold text-[color:var(--analyze-bg)] transition opacity-95 hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {t("analyze.upload.actions.preview", {
                    defaultValue: "Preview",
                  })}
                </button>
              </div>
            ) : null}
          </div>
        </div>

        <div className="border-t border-[color:var(--analyze-border)] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3 text-start text-sm font-semibold text-[color:var(--analyze-muted)]">
            <LockIcon className="h-5 w-5 shrink-0 text-[color:var(--analyze-soft-muted)]" />
            <span>
              {t("analyze.upload.privacy", {
                defaultValue:
                  "Your data is private and secure. We never share your information.",
              })}
            </span>
          </div>
        </div>
      </section>

      {isPreviewOpen && file ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/60 px-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-[20px] border border-[color:var(--analyze-border)] bg-[var(--analyze-card)] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
            <div className="flex items-start justify-between gap-4">
              <div className="text-start">
                <p className="text-xl font-semibold tracking-[-0.02em] text-[color:var(--analyze-text)]">
                  {t("analyze.upload.preview.title", {
                    defaultValue: "CV Preview",
                  })}
                </p>

                <p className="mt-1 text-sm font-medium text-[color:var(--analyze-muted)]">
                  {file.name} • {formatFileSize(file.size)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsPreviewOpen(false)}
                className="rounded-[12px] border border-[color:var(--analyze-border)] bg-[var(--analyze-card-soft)] px-4 py-2 text-sm font-semibold text-[color:var(--analyze-text)] transition hover:border-[color:var(--analyze-accent)]"
              >
                {t("analyze.upload.preview.close", {
                  defaultValue: "Close",
                })}
              </button>
            </div>

            <div className="mt-6 rounded-[16px] border border-[color:var(--analyze-border)] bg-[var(--analyze-card-soft)] p-5">
              <p className="text-sm font-semibold text-[color:var(--analyze-text)]">
                {t("analyze.upload.preview.detectedSections", {
                  defaultValue: "Detected sections",
                })}
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {detectedSections.map((section) => (
                  <div
                    key={section.key}
                    className="flex items-center gap-2 rounded-[14px] border border-[color:var(--analyze-border)] bg-[var(--analyze-card)] px-4 py-3 text-sm font-semibold text-[color:var(--analyze-muted)]"
                  >
                    <CheckCircleIcon className="h-4 w-4 text-emerald-500" />
                    {t(section.key, {
                      defaultValue: section.defaultValue,
                    })}
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-[14px] border border-[color:var(--analyze-border)] bg-[var(--analyze-card)] p-4">
                <div className="space-y-2">
                  <span className="block h-3 w-2/3 rounded-full bg-[var(--analyze-card-soft)]" />
                  <span className="block h-3 w-full rounded-full bg-[var(--analyze-card-soft)]" />
                  <span className="block h-3 w-5/6 rounded-full bg-[var(--analyze-card-soft)]" />
                  <span className="block h-3 w-3/4 rounded-full bg-[var(--analyze-card-soft)]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

function FileFormatIcon({
  fileName,
  active,
}: {
  fileName?: string;
  active: boolean;
}) {
  const extension = getFileExtension(fileName || "");

  const label =
    extension === "pdf"
      ? "PDF"
      : extension === "docx"
        ? "DOCX"
        : extension === "doc"
          ? "DOC"
          : "CV";

  const isPdf = extension === "pdf";

  return (
    <span
      className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-[14px] border ${
        active
          ? isPdf
            ? "border-rose-500/25 bg-rose-500/10 text-rose-500"
            : "border-sky-500/25 bg-sky-500/10 text-sky-500"
          : "border-[color:var(--analyze-border)] bg-[var(--analyze-card-soft)] text-[color:var(--analyze-soft-muted)]"
      }`}
    >
      <FileTextIcon className="h-7 w-7" />

      <span
        className={`absolute -end-1 -top-1 rounded-md px-1.5 py-0.5 text-[9px] font-semibold ${
          active
            ? isPdf
              ? "bg-rose-600 text-white"
              : "bg-sky-600 text-white"
            : "bg-[var(--analyze-border-strong)] text-[color:var(--analyze-muted)]"
        }`}
      >
        {label}
      </span>
    </span>
  );
}

function getFileExtension(fileName: string) {
  return fileName.split(".").pop()?.toLowerCase() || "";
}

function formatFileSize(size: number) {
  if (size < 1024 * 1024) {
    return `${Math.max(size / 1024, 1).toFixed(1)} KB`;
  }

  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}
