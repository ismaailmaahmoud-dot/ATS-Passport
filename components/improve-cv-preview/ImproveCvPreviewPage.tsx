"use client";

import Link from "next/link";
import { type ReactNode, useMemo, useState } from "react";
import { type TFunction } from "i18next";
import { useTranslation } from "react-i18next";
import { ProductButton } from "@/components/product/shared/ProductButton";
import { ProductCard } from "@/components/product/shared/ProductCard";
import { ProductIconBadge } from "@/components/product/shared/ProductIconBadge";
import { ProductPageShell } from "@/components/product/shared/ProductPageShell";
import { ProductStatusPill } from "@/components/product/shared/ProductStatusPill";
import { ImproveCvIcon } from "@/components/improve-cv/ImproveCvIcons";
import {
  downloadImprovedCvPdf,
  type ImprovedCvPdfContent,
} from "./utils/downloadImprovedCvPdf";

type ExportAction = "pdf" | "copy" | null;

const keywordItems = [
  "Product Strategy",
  "Roadmapping",
  "User Research",
  "SQL",
  "A/B Testing",
  "Stakeholder Management",
];

const exportFileName = "improved-cv-alex-johnson.pdf";

export function ImproveCvPreviewPage() {
  const { t } = useTranslation("app");
  const [copied, setCopied] = useState(false);
  const [exporting, setExporting] = useState<ExportAction>(null);

  const cvContent = useMemo(() => getCvContent(t), [t]);
  const improvedCvText = useMemo(
    () => buildCvPlainText(cvContent),
    [cvContent],
  );

  const appliedChanges = [
    t("improveCvPreview.changes.items.summary", {
      defaultValue:
        "Rewrote professional summary for stronger Product Manager alignment.",
    }),
    t("improveCvPreview.changes.items.keywords", {
      defaultValue:
        "Added relevant JD keywords naturally across summary, skills, and experience.",
    }),
    t("improveCvPreview.changes.items.achievements", {
      defaultValue:
        "Improved experience bullets with measurable outcomes and clearer ownership.",
    }),
    t("improveCvPreview.changes.items.honesty", {
      defaultValue: "Kept improvements honest and ATS-readable.",
    }),
  ];

  async function handleDownloadPdf() {
    if (exporting) return;

    try {
      setExporting("pdf");
      await downloadImprovedCvPdf(cvContent);
    } catch (error) {
      console.error("Failed to download improved CV PDF:", error);
    } finally {
      setExporting(null);
    }
  }

  async function copyCvText() {
    if (exporting) return;

    try {
      setExporting("copy");
      await navigator.clipboard.writeText(improvedCvText);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 1600);
    } catch {
      setCopied(false);
    } finally {
      setExporting(null);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f9fc] text-[#121827] [html[data-theme='dark']_&]:bg-[#070b16]">
      <ProductPageShell size="wide" className="py-5 sm:py-6 lg:py-7">
        <header className="flex flex-col gap-3 border-b border-[#dde5ee] pb-4 [html[data-theme='dark']_&]:border-white/10 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3">
            <Link
              href="/improve-cv"
              aria-label={t("improveCvPreview.header.backToEdit", {
                defaultValue: "Back to edit",
              })}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#dde5ee] bg-white text-[#121827] transition hover:border-[#ff5f72] hover:text-[#ff5f72] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.04] [html[data-theme='dark']_&]:text-white"
            >
              <ImproveCvIcon
                name="arrowLeft"
                className="h-[18px] w-[18px] rtl:rotate-180"
              />
            </Link>

            <div className="text-start">
              <p className="ats-accent-label mb-1">
                {t("improveCvPreview.header.eyebrow", {
                  defaultValue: "Final CV Preview",
                })}
              </p>

              <h1 className="max-w-[820px] text-[28px] font-semibold leading-[1.08] tracking-[-0.04em] text-[#121827] [html[data-theme='dark']_&]:text-white sm:text-[32px] lg:text-[34px]">
                {t("improveCvPreview.header.title", {
                  defaultValue: "Your improved CV is ready",
                })}
              </h1>

              <p className="ats-muted-text mt-1.5 max-w-[680px]">
                {t("improveCvPreview.header.description", {
                  defaultValue:
                    "Review the final improved version, download it, or go back to edit any suggestion before exporting.",
                })}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:justify-end">
            <ProductStatusPill tone="emerald">
              {t("improveCvPreview.header.ready", {
                defaultValue: "Ready to export",
              })}
            </ProductStatusPill>

            <Link
              href="/improve-cv"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-[10px] border border-[#d8e0ea] bg-white px-4 text-[12.5px] font-semibold text-[#121827] transition hover:border-[#ff5f72]/45 hover:bg-[#f8fafc] hover:text-[#d94b5f] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-white"
            >
              <ImproveCvIcon
                name="arrowLeft"
                className="h-4 w-4 rtl:rotate-180"
              />
              {t("improveCvPreview.header.backToEditButton", {
                defaultValue: "Back to edit",
              })}
            </Link>

            <ProductButton
              type="button"
              variant="primary"
              size="md"
              onClick={handleDownloadPdf}
              disabled={exporting !== null}
            >
              <ImproveCvIcon name="file" className="h-4 w-4" />
              {exporting === "pdf"
                ? t("improveCvPreview.header.preparingPdf", {
                    defaultValue: "Preparing PDF...",
                  })
                : t("improveCvPreview.header.downloadPdf", {
                    defaultValue: "Download PDF",
                  })}
            </ProductButton>
          </div>
        </header>

        <section className="mt-4 grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-4">
            <ProductCard className="overflow-hidden p-0">
              <div className="border-b border-[#dde5ee] bg-[linear-gradient(135deg,#fff7f8_0%,#ffffff_55%,#f8fbff_100%)] p-4 [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-[linear-gradient(135deg,rgba(255,123,134,0.12)_0%,rgba(255,255,255,0.035)_55%,rgba(255,255,255,0.02)_100%)] sm:p-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="ats-accent-label">
                      {t("improveCvPreview.score.eyebrow", {
                        defaultValue: "Improvement Result",
                      })}
                    </p>

                    <h2 className="ats-card-title mt-1 text-[18px]">
                      {t("improveCvPreview.score.title", {
                        defaultValue: "Estimated match score improved",
                      })}
                    </h2>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-3 lg:min-w-[390px]">
                    <ScoreStat
                      label={t("improveCvPreview.score.before", {
                        defaultValue: "Before",
                      })}
                      value="62%"
                      tone="rose"
                    />
                    <ScoreStat
                      label={t("improveCvPreview.score.lift", {
                        defaultValue: "Lift",
                      })}
                      value="+30%"
                      tone="accent"
                    />
                    <ScoreStat
                      label={t("improveCvPreview.score.after", {
                        defaultValue: "After",
                      })}
                      value="92%"
                      tone="emerald"
                    />
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-5">
                <CvPaper cv={cvContent} />
              </div>
            </ProductCard>
          </div>

          <aside className="space-y-4 xl:sticky xl:top-20">
            <ProductCard className="p-4">
              <div className="flex items-start gap-3">
                <ProductIconBadge tone="emerald" size="md">
                  <ImproveCvIcon name="check" className="h-[18px] w-[18px]" />
                </ProductIconBadge>

                <div>
                  <h2 className="ats-card-title">
                    {t("improveCvPreview.actions.title", {
                      defaultValue: "Export options",
                    })}
                  </h2>

                  <p className="ats-muted-text mt-1.5">
                    {t("improveCvPreview.actions.description", {
                      defaultValue:
                        "Download the improved CV, copy the text, or return to edit before final export.",
                    })}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid gap-2">
                <ProductButton
                  type="button"
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={handleDownloadPdf}
                  disabled={exporting !== null}
                >
                  <ImproveCvIcon name="file" className="h-4 w-4" />
                  {exporting === "pdf"
                    ? t("improveCvPreview.actions.preparingPdf", {
                        defaultValue: "Preparing PDF...",
                      })
                    : t("improveCvPreview.actions.downloadPdf", {
                        defaultValue: "Download PDF",
                      })}
                </ProductButton>

                <ProductButton
                  type="button"
                  variant="neutral"
                  size="md"
                  className="w-full"
                  onClick={copyCvText}
                  disabled={exporting !== null}
                >
                  <ImproveCvIcon name="file" className="h-4 w-4" />
                  {copied
                    ? t("improveCvPreview.actions.copied", {
                        defaultValue: "Copied",
                      })
                    : t("improveCvPreview.actions.copyText", {
                        defaultValue: "Copy CV text",
                      })}
                </ProductButton>

                <ProductButton
                  type="button"
                  variant="neutral"
                  size="md"
                  className="w-full"
                  disabled
                >
                  <ImproveCvIcon name="file" className="h-4 w-4" />
                  {t("improveCvPreview.actions.downloadDocx", {
                    defaultValue: "Download DOCX soon",
                  })}
                </ProductButton>
              </div>

              <p className="ats-soft-muted-text mt-3">
                {t("improveCvPreview.actions.pdfHint", {
                  defaultValue:
                    "PDF export downloads a real text-based PDF file directly, not a browser print screen.",
                })}
              </p>
            </ProductCard>

            <ProductCard className="p-4">
              <h2 className="ats-card-title">
                {t("improveCvPreview.changes.title", {
                  defaultValue: "Changes applied",
                })}
              </h2>

              <ul className="mt-4 space-y-3">
                {appliedChanges.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2 text-[12px] font-semibold leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58"
                  >
                    <ImproveCvIcon
                      name="check"
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </ProductCard>

            <ProductCard className="p-4">
              <h2 className="ats-card-title">
                {t("improveCvPreview.keywords.title", {
                  defaultValue: "Keywords added",
                })}
              </h2>

              <div className="mt-4 flex flex-wrap gap-2">
                {keywordItems.map((keyword) => (
                  <span
                    key={keyword}
                    className="rounded-[8px] border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 [html[data-theme='dark']_&]:border-emerald-400/20 [html[data-theme='dark']_&]:bg-emerald-400/10 [html[data-theme='dark']_&]:text-emerald-300"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </ProductCard>

            <ProductCard variant="soft" className="p-4">
              <h2 className="ats-card-title">
                {t("improveCvPreview.next.title", {
                  defaultValue: "Need to change something?",
                })}
              </h2>

              <p className="ats-muted-text mt-1.5">
                {t("improveCvPreview.next.description", {
                  defaultValue:
                    "Go back to the improvement workspace, adjust any wording, then generate the final CV again.",
                })}
              </p>

              <div className="mt-4 grid gap-2">
                <Link
                  href="/improve-cv"
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[10px] border border-[#d8e0ea] bg-white px-4 text-[12.5px] font-semibold text-[#121827] transition hover:border-[#ff5f72]/45 hover:bg-[#f8fafc] hover:text-[#d94b5f] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-white"
                >
                  <ImproveCvIcon
                    name="arrowLeft"
                    className="h-4 w-4 rtl:rotate-180"
                  />
                  {t("improveCvPreview.next.backToEdit", {
                    defaultValue: "Back to edit",
                  })}
                </Link>

                <Link
                  href="/results"
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[10px] bg-[#ff5f72] px-4 text-[12.5px] font-semibold text-white shadow-[0_6px_14px_rgba(255,95,114,0.16)] transition hover:bg-[#d94b5f]"
                >
                  <ImproveCvIcon name="sparkles" className="h-4 w-4" />
                  {t("improveCvPreview.next.rescan", {
                    defaultValue: "Rescan CV",
                  })}
                </Link>
              </div>
            </ProductCard>
          </aside>
        </section>
      </ProductPageShell>
    </main>
  );
}

function ScoreStat({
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
      className={`rounded-[13px] border px-3 py-2.5 ${
        tone === "emerald"
          ? "border-emerald-200 bg-emerald-50 text-emerald-700 [html[data-theme='dark']_&]:border-emerald-400/20 [html[data-theme='dark']_&]:bg-emerald-400/10 [html[data-theme='dark']_&]:text-emerald-300"
          : tone === "accent"
            ? "border-[#ff5f72]/25 bg-[#fff0f2] text-[#d94b5f] [html[data-theme='dark']_&]:border-[#ff7b86]/20 [html[data-theme='dark']_&]:bg-[#ff7b86]/10 [html[data-theme='dark']_&]:text-[#ff9aa5]"
            : "border-[#ff5f72]/20 bg-[#fff7f8] text-[#d94b5f] [html[data-theme='dark']_&]:border-[#ff7b86]/18 [html[data-theme='dark']_&]:bg-[#ff7b86]/8 [html[data-theme='dark']_&]:text-[#ff9aa5]"
      }`}
    >
      <span className="block text-[10.5px] font-semibold leading-none opacity-70">
        {label}
      </span>

      <strong className="mt-1 block text-[21px] font-semibold tracking-[-0.04em]">
        {value}
      </strong>
    </div>
  );
}

function CvPaper({ cv }: { cv: ImprovedCvPdfContent }) {
  return (
    <article className="mx-auto max-w-[820px] rounded-[18px] border border-[#dde5ee] bg-white px-7 py-7 shadow-[0_16px_40px_rgba(15,23,42,0.08)] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.04]">
      <div className="border-b border-[#dde5ee] pb-4 [html[data-theme='dark']_&]:border-white/10">
        <h2 className="text-[28px] font-semibold tracking-[-0.04em] text-[#121827] [html[data-theme='dark']_&]:text-white">
          {cv.name}
        </h2>

        <p className="mt-1 text-[14px] font-semibold text-[#d94b5f] [html[data-theme='dark']_&]:text-[#ff9aa5]">
          {cv.role}
        </p>

        <p className="mt-2 text-[12px] font-semibold leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
          {cv.contact}
        </p>
      </div>

      <CvSection title={cv.summaryTitle}>
        <p>{cv.summary}</p>
      </CvSection>

      <CvSection title={cv.experienceTitle}>
        <div>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="text-[14px] font-semibold text-[#121827] [html[data-theme='dark']_&]:text-white">
                {cv.experienceRole}
              </h3>

              <p className="text-[12.5px] font-semibold text-[#526078] [html[data-theme='dark']_&]:text-white/58">
                {cv.experienceCompany}
              </p>
            </div>

            <p className="text-[12px] font-semibold text-[#66758b] [html[data-theme='dark']_&]:text-white/45">
              {cv.experiencePeriod}
            </p>
          </div>

          <ul className="mt-3 list-disc space-y-2 ps-5">
            {cv.experienceBullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </CvSection>

      <CvSection title={cv.skillsTitle}>
        <div className="flex flex-wrap gap-2">
          {cv.skills.map((keyword) => (
            <span
              key={keyword}
              className="rounded-[8px] border border-[#dde5ee] bg-[#fbfdff] px-2.5 py-1 text-[11px] font-semibold text-[#526078] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-white/58"
            >
              {keyword}
            </span>
          ))}
        </div>
      </CvSection>
    </article>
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
    <section className="mt-5 text-[12.8px] font-medium leading-6 text-[#263244] [html[data-theme='dark']_&]:text-white/72">
      <h3 className="ats-cv-section-label mb-2">{title}</h3>

      {children}
    </section>
  );
}

function buildCvPlainText(cv: ImprovedCvPdfContent) {
  return `${cv.name}
${cv.role}

${cv.summaryTitle}
${cv.summary}

${cv.experienceTitle}
${cv.experienceRole} · ${cv.experienceCompany}
${cv.experiencePeriod}

${cv.experienceBullets.map((item) => `- ${item}`).join("\n")}

${cv.skillsTitle}
${cv.skills.join(" · ")}`;
}

function getCvContent(t: TFunction<"app">): ImprovedCvPdfContent {
  return {
    fileName: exportFileName,
    name: t("improveCvPreview.cv.name", {
      defaultValue: "Alex Johnson",
    }),
    role: t("improveCvPreview.cv.role", {
      defaultValue: "Product Manager",
    }),
    contact: t("improveCvPreview.cv.contact", {
      defaultValue:
        "alex.johnson@email.com · +1 555 0147 · LinkedIn: /in/alexjohnson",
    }),
    summaryTitle: t("improveCvPreview.cv.sections.summary", {
      defaultValue: "Professional Summary",
    }),
    summary: t("improveCvPreview.cv.summary", {
      defaultValue:
        "Results-driven Product Manager with 3+ years of experience building user-centered fintech products. Skilled in product strategy, roadmapping, user research, SQL analysis, A/B testing, and cross-functional delivery.",
    }),
    experienceTitle: t("improveCvPreview.cv.sections.experience", {
      defaultValue: "Experience",
    }),
    experienceRole: t("improveCvPreview.cv.experience.role", {
      defaultValue: "Product Manager",
    }),
    experienceCompany: t("improveCvPreview.cv.experience.company", {
      defaultValue: "FinTech Solutions",
    }),
    experiencePeriod: t("improveCvPreview.cv.experience.period", {
      defaultValue: "Jan 2022 – Present",
    }),
    experienceBullets: [
      t("improveCvPreview.cv.experience.bullets.launch", {
        defaultValue:
          "Led a cross-functional team of 6 to launch 4 product features and improve activation by 28%.",
      }),
      t("improveCvPreview.cv.experience.bullets.roadmap", {
        defaultValue:
          "Owned the product roadmap and prioritized 20+ initiatives using user feedback, business value, and data insights.",
      }),
      t("improveCvPreview.cv.experience.bullets.testing", {
        defaultValue:
          "Used SQL and A/B testing to track adoption, identify friction points, and improve product decisions.",
      }),
      t("improveCvPreview.cv.experience.bullets.delivery", {
        defaultValue:
          "Partnered with design, engineering, and stakeholders to deliver measurable product outcomes.",
      }),
    ],
    skillsTitle: t("improveCvPreview.cv.sections.skills", {
      defaultValue: "Key Skills",
    }),
    skills: keywordItems,
  };
}
