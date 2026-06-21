import type { CSSProperties, ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { ProductCard } from "@/components/product/shared/ProductCard";
import { ProductStatusPill } from "@/components/product/shared/ProductStatusPill";
import { previewExperienceItems, previewSkillItems } from "./data";
import { BuildCvIcon } from "./BuildCvIcons";
import type { BuildStepKey, FormState, IconName } from "./types";
import styles from "./css/BuildCvPage.module.css";

export function BuildCvPreview({
  form,
  summary,
  currentStep,
}: {
  form: FormState;
  summary: string;
  currentStep: BuildStepKey;
}) {
  return (
    <aside className="space-y-3 xl:sticky xl:top-20">
      <LiveCvPreview form={form} summary={summary} />
      <MatchScorePreview currentStep={currentStep} />
    </aside>
  );
}

function LiveCvPreview({
  form,
  summary,
}: {
  form: FormState;
  summary: string;
}) {
  const { t } = useTranslation("app");

  return (
    <ProductCard className="p-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-[14px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
          {t("buildCv.preview.title", { defaultValue: "Live CV preview" })}
        </h2>

        <ProductStatusPill tone="emerald" className="gap-1.5">
          <BuildCvIcon name="check" className="h-3.5 w-3.5" />
          {t("buildCv.preview.atsFriendly", {
            defaultValue: "ATS-friendly",
          })}
        </ProductStatusPill>
      </div>

      <div
        className={`${styles.cvPaper} mt-3 rounded-[12px] border border-[#dde5ee] p-4`}
      >
        <h3 className="text-[23px] font-extrabold leading-none tracking-[-0.045em] text-slate-950">
          {form.fullName.toUpperCase()}
        </h3>

        <p className="mt-2 text-[12.5px] font-extrabold text-[#d94b5f]">
          {form.title}
        </p>

        <div className="mt-3 grid gap-x-3 gap-y-2 border-b border-slate-200 pb-3 text-[9.8px] font-semibold text-slate-500 sm:grid-cols-2">
          <PreviewContact icon="mail" label={form.email} />
          <PreviewContact icon="phone" label={form.phone} />
          <PreviewContact icon="pin" label={form.location} />
          <PreviewContact icon="linkedin" label={form.linkedin} />
          <PreviewContact icon="globe" label={form.website} />
        </div>

        {form.headline ? (
          <p className="mt-3 rounded-[8px] bg-slate-50 px-3 py-2 text-[10.2px] font-bold leading-4 text-slate-600">
            {form.headline}
          </p>
        ) : null}

        <PreviewSection
          title={t("buildCv.preview.summaryTitle", {
            defaultValue: "PROFESSIONAL SUMMARY",
          })}
        >
          <p className="text-[10.5px] font-semibold leading-[1.65] text-slate-700">
            {summary}
          </p>
        </PreviewSection>

        <PreviewSection
          title={t("buildCv.preview.experienceTitle", {
            defaultValue: "EXPERIENCE",
          })}
        >
          {previewExperienceItems.map((item, index) => (
            <div
              key={`${item.role}-${item.company}`}
              className={index > 0 ? "mt-3.5" : ""}
            >
              <PreviewExperience
                id={`experience-${index + 1}`}
                role={t(`buildCv.preview.experience.${index}.role`, {
                  defaultValue: item.role,
                })}
                company={t(`buildCv.preview.experience.${index}.company`, {
                  defaultValue: item.company,
                })}
                date={t(`buildCv.preview.experience.${index}.date`, {
                  defaultValue: item.date,
                })}
                bullets={item.bullets}
              />
            </div>
          ))}
        </PreviewSection>

        <PreviewSection
          title={t("buildCv.preview.skillsTitle", {
            defaultValue: "SKILLS",
          })}
        >
          <div className="flex flex-wrap gap-1.5">
            {previewSkillItems.map((skill) => (
              <span
                key={skill.key}
                className="rounded-[5px] border border-slate-200 bg-slate-50 px-2 py-1 text-[8.8px] font-bold text-slate-600"
              >
                {t(`buildCv.skills.${skill.key}`, {
                  defaultValue: skill.label,
                })}
              </span>
            ))}
          </div>
        </PreviewSection>

        <PreviewSection
          title={t("buildCv.preview.educationTitle", {
            defaultValue: "EDUCATION",
          })}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10.5px] font-extrabold text-slate-900">
                {t("buildCv.preview.education.degree", {
                  defaultValue: "MSc in Management",
                })}
              </p>

              <p className="mt-1 text-[9.8px] font-semibold text-slate-500">
                {t("buildCv.preview.education.school", {
                  defaultValue: "University College London, UK",
                })}
              </p>
            </div>

            <span className="text-[9.8px] font-semibold text-slate-500">
              {t("buildCv.preview.education.date", {
                defaultValue: "2016 – 2018",
              })}
            </span>
          </div>
        </PreviewSection>

        <button
          type="button"
          className="mx-auto mt-4 flex h-9 items-center justify-center gap-2 rounded-[9px] border border-slate-200 bg-white px-3.5 text-[11.5px] font-extrabold text-slate-700 transition hover:border-[#ff5f72] hover:text-[#ff5f72]"
        >
          <BuildCvIcon name="expand" className="h-4 w-4" />
          {t("buildCv.preview.expandPreview", {
            defaultValue: "Expand preview",
          })}
        </button>
      </div>
    </ProductCard>
  );
}

function MatchScorePreview({ currentStep }: { currentStep: BuildStepKey }) {
  const { t } = useTranslation("app");

  const scoreByStep: Record<BuildStepKey, number> = {
    profile: 72,
    summary: 78,
    experience: 84,
    export: 88,
  };

  const score = scoreByStep[currentStep];

  return (
    <section className="rounded-[14px] border border-[#ff5f72]/20 bg-[#fff0f2] p-4 [html[data-theme='dark']_&]:border-[#ff7b86]/20 [html[data-theme='dark']_&]:bg-[#ff7b86]/10">
      <div className="grid grid-cols-[minmax(0,1fr)_78px] items-center gap-4">
        <div>
          <h2 className="text-[14px] font-extrabold tracking-[-0.02em] text-[#121827] [html[data-theme='dark']_&]:text-white">
            {t("buildCv.score.title", {
              defaultValue: "Match readiness",
            })}
          </h2>

          <p className="mt-1.5 text-[12px] font-medium leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
            {t("buildCv.score.description", {
              defaultValue:
                "The score improves as your CV becomes more aligned with the target job.",
            })}
          </p>
        </div>

        <div className="flex flex-col items-center">
          <div
            className={styles.scoreRing}
            style={{ "--score": `${score}%` } as CSSProperties}
          >
            <span
              className={`${styles.scoreRingValue} text-[19px] font-extrabold tracking-[-0.045em] text-[#121827] [html[data-theme='dark']_&]:text-white`}
            >
              {score}%
            </span>
          </div>

          <span className="mt-2 text-[11px] font-extrabold text-emerald-700 [html[data-theme='dark']_&]:text-emerald-300">
            {t("buildCv.score.label", { defaultValue: "Good" })}
          </span>
        </div>
      </div>
    </section>
  );
}

function PreviewContact({ icon, label }: { icon: IconName; label: string }) {
  if (!label) return null;

  return (
    <div className="flex min-w-0 items-center gap-2">
      <BuildCvIcon
        name={icon}
        className="h-3.5 w-3.5 shrink-0 text-slate-400"
      />
      <span className="truncate">{label}</span>
    </div>
  );
}

function PreviewSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-3.5">
      <h4 className="mb-2 text-[9.8px] font-extrabold tracking-[0.035em] text-slate-950">
        {title}
      </h4>
      {children}
    </section>
  );
}

function PreviewExperience({
  id,
  role,
  company,
  date,
  bullets,
}: {
  id: string;
  role: string;
  company: string;
  date: string;
  bullets: string[];
}) {
  return (
    <article>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10.5px] font-extrabold text-slate-950">{role}</p>
          <p className="mt-1 text-[9.6px] font-semibold text-slate-500">
            {company}
          </p>
        </div>

        <span className="whitespace-nowrap text-[9.5px] font-semibold text-slate-500">
          {date}
        </span>
      </div>

      <ul className="mt-2 list-disc space-y-1 ps-4 text-[9.8px] font-semibold leading-4 text-slate-700">
        {bullets.map((bullet, index) => (
          <li key={`${id}-bullet-${index}`}>{bullet}</li>
        ))}
      </ul>
    </article>
  );
}
