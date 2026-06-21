import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { ProductButton } from "@/components/product/shared/ProductButton";
import { ProductCard } from "@/components/product/shared/ProductCard";
import { ProductIconBadge } from "@/components/product/shared/ProductIconBadge";
import { ProductStatusPill } from "@/components/product/shared/ProductStatusPill";
import { stepItems, summaryTipItems } from "./data";
import { BuildCvIcon } from "./BuildCvIcons";
import type { BuildStepKey, FormState, IconName } from "./types";
import styles from "./css/BuildCvPage.module.css";

type BuildCvEditorProps = {
  form: FormState;
  summary: string;
  summaryCount: number;
  currentStep: BuildStepKey;
  onStepChange: (step: BuildStepKey) => void;
  onFieldChange: (name: keyof FormState, value: string) => void;
  onSummaryChange: (value: string) => void;
};

export function BuildCvEditor({
  form,
  summary,
  summaryCount,
  currentStep,
  onStepChange,
  onFieldChange,
  onSummaryChange,
}: BuildCvEditorProps) {
  const stepOrder = useMemo(() => stepItems.map((step) => step.key), []);

  const currentIndex = stepOrder.indexOf(currentStep);
  const isFirstStep = currentIndex === 0;
  const isLastStep = currentIndex === stepOrder.length - 1;

  function goToPreviousStep() {
    if (isFirstStep) return;
    onStepChange(stepOrder[currentIndex - 1]);
  }

  function goToNextStep() {
    if (isLastStep) return;
    onStepChange(stepOrder[currentIndex + 1]);
  }

  return (
    <section className="min-w-0">
      <BuildStepper currentStep={currentStep} />

      <div className="mt-4">
        {currentStep === "profile" ? (
          <PersonalInfoCard form={form} onChange={onFieldChange} />
        ) : null}

        {currentStep === "summary" ? (
          <SummaryCard
            summary={summary}
            summaryCount={summaryCount}
            onSummaryChange={onSummaryChange}
          />
        ) : null}

        {currentStep === "experience" ? <ExperienceCard /> : null}

        {currentStep === "export" ? <ExportCard /> : null}

        <WizardActions
          currentStep={currentStep}
          isFirstStep={isFirstStep}
          isLastStep={isLastStep}
          onPrevious={goToPreviousStep}
          onNext={goToNextStep}
        />
      </div>
    </section>
  );
}

function BuildStepper({ currentStep }: { currentStep: BuildStepKey }) {
  const { t } = useTranslation("app");

  const activeIndex = stepItems.findIndex((step) => step.key === currentStep);

  return (
    <ProductCard className="px-4 py-3">
      <div className="relative mx-auto max-w-[620px]">
        <div className="absolute start-[48px] end-[48px] top-[14px] h-px bg-[#d8e0ea] [html[data-theme='dark']_&]:bg-white/10" />

        <div className="relative grid grid-cols-4 gap-0">
          {stepItems.map((step, index) => {
            const active = step.key === currentStep;
            const done = index < activeIndex;

            return (
              <div
                key={step.key}
                className="flex flex-col items-center text-center"
              >
                <span
                  className={`flex h-[29px] w-[29px] items-center justify-center rounded-full text-[11.5px] font-extrabold transition ${
                    active
                      ? "bg-[#ff5f72] text-white shadow-[0_6px_14px_rgba(255,95,114,0.18)]"
                      : done
                        ? "border border-emerald-100 bg-emerald-50 text-emerald-600 [html[data-theme='dark']_&]:border-emerald-400/15 [html[data-theme='dark']_&]:bg-emerald-400/10 [html[data-theme='dark']_&]:text-emerald-300"
                        : "border border-[#d8e0ea] bg-white text-[#526078] [html[data-theme='dark']_&]:border-white/15 [html[data-theme='dark']_&]:bg-[#070b16] [html[data-theme='dark']_&]:text-white/58"
                  }`}
                >
                  {done ? (
                    <BuildCvIcon name="check" className="h-3.5 w-3.5" />
                  ) : (
                    index + 1
                  )}
                </span>

                <span
                  className={`mt-1.5 max-w-[76px] text-[9.8px] font-extrabold leading-4 ${
                    active
                      ? "text-[#121827] [html[data-theme='dark']_&]:text-white"
                      : done
                        ? "text-emerald-700 [html[data-theme='dark']_&]:text-emerald-300"
                        : "text-[#526078] [html[data-theme='dark']_&]:text-white/58"
                  }`}
                >
                  {t(`buildCv.steps.${step.key}`, {
                    defaultValue: step.label,
                  })}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </ProductCard>
  );
}

function PersonalInfoCard({
  form,
  onChange,
}: {
  form: FormState;
  onChange: (name: keyof FormState, value: string) => void;
}) {
  const { t } = useTranslation("app");

  return (
    <ProductCard className="p-4 sm:p-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-[18px] font-extrabold tracking-[-0.03em] text-[#121827] [html[data-theme='dark']_&]:text-white">
            {t("buildCv.personal.title", {
              defaultValue: "Personal information",
            })}
          </h2>

          <p className="mt-1.5 text-[12.5px] font-medium leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
            {t("buildCv.personal.description", {
              defaultValue:
                "This appears at the top of your CV and should be easy to scan.",
            })}
          </p>
        </div>

        <ProductStatusPill tone="rose">
          {t("buildCv.personal.stepLabel", { defaultValue: "Step 1 of 4" })}
        </ProductStatusPill>
      </div>

      <div className="mt-4 grid gap-x-4 gap-y-3 lg:grid-cols-2">
        <TextInput
          label={t("buildCv.fields.fullName", { defaultValue: "Full name" })}
          value={form.fullName}
          onChange={(value) => onChange("fullName", value)}
        />

        <TextInput
          label={t("buildCv.fields.title", {
            defaultValue: "Professional title",
          })}
          value={form.title}
          onChange={(value) => onChange("title", value)}
        />

        <TextInput
          label={t("buildCv.fields.email", { defaultValue: "Email" })}
          value={form.email}
          onChange={(value) => onChange("email", value)}
        />

        <TextInput
          label={t("buildCv.fields.phone", { defaultValue: "Phone" })}
          value={form.phone}
          onChange={(value) => onChange("phone", value)}
        />

        <TextInput
          label={t("buildCv.fields.location", { defaultValue: "Location" })}
          value={form.location}
          onChange={(value) => onChange("location", value)}
        />

        <TextInput
          label={t("buildCv.fields.linkedin", {
            defaultValue: "LinkedIn profile",
          })}
          value={form.linkedin}
          onChange={(value) => onChange("linkedin", value)}
        />

        <TextInput
          label={t("buildCv.fields.website", {
            defaultValue: "Portfolio or website",
          })}
          value={form.website}
          onChange={(value) => onChange("website", value)}
        />

        <TextInput
          label={t("buildCv.fields.headline", {
            defaultValue: "Headline",
          })}
          value={form.headline}
          onChange={(value) => onChange("headline", value)}
        />
      </div>

      <div className="mt-4 flex flex-col gap-3 rounded-[12px] border border-[#ff5f72]/20 bg-[#fff0f2] px-3.5 py-3 [html[data-theme='dark']_&]:border-[#ff7b86]/20 [html[data-theme='dark']_&]:bg-[#ff7b86]/10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-2.5">
          <ProductIconBadge tone="rose" size="sm" className="bg-white">
            <BuildCvIcon name="lightbulb" className="h-4 w-4" />
          </ProductIconBadge>

          <p className="text-[12px] font-semibold leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/64">
            <span className="font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
              {t("buildCv.personal.suggestionLabel", {
                defaultValue: "Suggestion:",
              })}
            </span>{" "}
            {t("buildCv.personal.suggestion", {
              defaultValue:
                "Make the headline specific to the job title and main outcome.",
            })}
          </p>
        </div>

        <ProductButton variant="neutral" size="sm" className="shrink-0">
          <BuildCvIcon name="wand" className="h-4 w-4" />
          {t("buildCv.personal.improveHeadline", {
            defaultValue: "Improve headline",
          })}
        </ProductButton>
      </div>
    </ProductCard>
  );
}

function SummaryCard({
  summary,
  summaryCount,
  onSummaryChange,
}: {
  summary: string;
  summaryCount: number;
  onSummaryChange: (value: string) => void;
}) {
  const { t } = useTranslation("app");

  return (
    <ProductCard className="p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-[18px] font-extrabold tracking-[-0.03em] text-[#121827] [html[data-theme='dark']_&]:text-white">
            {t("buildCv.summary.title", {
              defaultValue: "Professional summary",
            })}
          </h2>

          <p className="mt-1.5 text-[12.5px] font-medium leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
            {t("buildCv.summary.description", {
              defaultValue:
                "Keep it concise, relevant, and connected to the job description.",
            })}
          </p>
        </div>

        <ProductStatusPill tone="rose">
          {t("buildCv.summary.stepLabel", { defaultValue: "Step 2 of 4" })}
        </ProductStatusPill>
      </div>

      <ProductCard variant="soft" className="mt-4 p-3.5">
        <textarea
          className={styles.textarea}
          value={summary}
          maxLength={500}
          onChange={(event) => onSummaryChange(event.target.value)}
          aria-label={t("buildCv.summary.textareaLabel", {
            defaultValue: "Professional summary",
          })}
        />

        <div className="mt-1 text-end text-[11px] font-semibold text-[#526078] [html[data-theme='dark']_&]:text-white/58">
          {summaryCount}/500
        </div>

        <div className="my-3 h-px bg-[#dde5ee] [html[data-theme='dark']_&]:bg-white/10" />

        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <BuildCvIcon
                name="check"
                className="h-4 w-4 text-emerald-600 [html[data-theme='dark']_&]:text-emerald-300"
              />
              <p className="text-[12.5px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
                {t("buildCv.summary.tipsTitle", {
                  defaultValue: "What improves the match",
                })}
              </p>
            </div>

            <div className="mt-2 space-y-1.5">
              {summaryTipItems.map((tip) => (
                <div key={tip.key} className="flex items-start gap-2">
                  <BuildCvIcon
                    name="check"
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 [html[data-theme='dark']_&]:text-emerald-300"
                  />
                  <span className="text-[11.5px] font-medium leading-4 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
                    {t(`buildCv.summaryTips.${tip.key}`, {
                      defaultValue: tip.label,
                    })}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <SmallAction
              tone="soft"
              icon="lightbulb"
              label={t("buildCv.summary.suggestSummary", {
                defaultValue: "Suggest summary",
              })}
            />

            <SmallAction
              icon="wand"
              label={t("buildCv.summary.makeAtsFriendly", {
                defaultValue: "Make ATS-friendly",
              })}
            />
          </div>
        </div>
      </ProductCard>
    </ProductCard>
  );
}

function ExperienceCard() {
  const { t } = useTranslation("app");

  return (
    <ProductCard className="p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-[18px] font-extrabold tracking-[-0.03em] text-[#121827] [html[data-theme='dark']_&]:text-white">
            {t("buildCv.experience.title", {
              defaultValue: "Experience highlights",
            })}
          </h2>

          <p className="mt-1.5 text-[12.5px] font-medium leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
            {t("buildCv.experience.description", {
              defaultValue:
                "Use measurable, role-focused bullets instead of generic responsibilities.",
            })}
          </p>
        </div>

        <ProductStatusPill tone="rose">
          {t("buildCv.experience.stepLabel", { defaultValue: "Step 3 of 4" })}
        </ProductStatusPill>
      </div>

      <div className="mt-4 rounded-[14px] border border-[#dde5ee] bg-[#fbfdff] p-3 text-start [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035]">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#d94b5f]">
          {t("buildCv.experience.before", { defaultValue: "Before" })}
        </p>

        <p className="mt-1.5 text-[12.5px] font-semibold leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
          {t("buildCv.experience.beforeText", {
            defaultValue: "Worked with teams to improve product features.",
          })}
        </p>

        <div className="mt-3 rounded-[12px] border border-[#ff5f72]/20 bg-[#fff0f2] p-3 [html[data-theme='dark']_&]:border-[#ff7b86]/20 [html[data-theme='dark']_&]:bg-[#ff7b86]/10">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#d94b5f]">
            {t("buildCv.experience.after", { defaultValue: "Improved" })}
          </p>

          <p className="mt-1.5 text-[12.5px] font-semibold leading-5 text-[#121827] [html[data-theme='dark']_&]:text-white/75">
            {t("buildCv.experience.afterText", {
              defaultValue:
                "Led cross-functional product initiatives that improved activation by 18% through user research, prioritization, and A/B testing.",
            })}
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap justify-end gap-2">
        <ProductButton variant="neutral" size="sm">
          {t("buildCv.experience.edit", { defaultValue: "Edit bullet" })}
        </ProductButton>

        <ProductButton variant="secondary" size="sm">
          <BuildCvIcon name="wand" className="h-4 w-4" />
          {t("buildCv.experience.generate", {
            defaultValue: "Generate more",
          })}
        </ProductButton>
      </div>
    </ProductCard>
  );
}

function ExportCard() {
  const { t } = useTranslation("app");

  return (
    <ProductCard className="p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-[18px] font-extrabold tracking-[-0.03em] text-[#121827] [html[data-theme='dark']_&]:text-white">
            {t("buildCv.export.title", {
              defaultValue: "Review and export",
            })}
          </h2>

          <p className="mt-1.5 text-[12.5px] font-medium leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
            {t("buildCv.export.description", {
              defaultValue:
                "Check the live preview, then download the ATS-friendly CV.",
            })}
          </p>
        </div>

        <ProductStatusPill tone="rose">
          {t("buildCv.export.stepLabel", { defaultValue: "Step 4 of 4" })}
        </ProductStatusPill>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {[
          "Contact details are complete",
          "Summary includes JD keywords",
          "Experience uses measurable impact",
        ].map((item) => (
          <div
            key={item}
            className="flex items-start gap-2 rounded-[12px] border border-[#dde5ee] bg-[#fbfdff] p-3 text-start [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035]"
          >
            <BuildCvIcon
              name="check"
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 [html[data-theme='dark']_&]:text-emerald-300"
            />

            <span className="text-[11.5px] font-semibold leading-4 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
              {item}
            </span>
          </div>
        ))}
      </div>
    </ProductCard>
  );
}

function WizardActions({
  currentStep,
  isFirstStep,
  isLastStep,
  onPrevious,
  onNext,
}: {
  currentStep: BuildStepKey;
  isFirstStep: boolean;
  isLastStep: boolean;
  onPrevious: () => void;
  onNext: () => void;
}) {
  const { t } = useTranslation("app");

  const nextLabelByStep: Record<BuildStepKey, string> = {
    profile: t("buildCv.actions.nextSummary", {
      defaultValue: "Next: Summary",
    }),
    summary: t("buildCv.actions.nextExperience", {
      defaultValue: "Next: Experience",
    }),
    experience: t("buildCv.actions.nextExport", {
      defaultValue: "Next: Export",
    }),
    export: t("buildCv.actions.downloadCv", {
      defaultValue: "Download CV",
    }),
  };

  return (
    <ProductCard className="mt-3 px-4 py-3.5">
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <ProductButton
          variant="neutral"
          size="md"
          className="w-full sm:w-auto"
          onClick={onPrevious}
          disabled={isFirstStep}
        >
          {t("buildCv.actions.back", { defaultValue: "Back" })}
        </ProductButton>

        <div className="flex flex-col gap-2.5 sm:flex-row">
          <ProductButton
            variant="neutral"
            size="md"
            className="w-full sm:w-auto"
          >
            <BuildCvIcon name="save" className="h-4 w-4" />
            {t("buildCv.actions.saveExit", { defaultValue: "Save & exit" })}
          </ProductButton>

          <ProductButton
            variant="primary"
            size="md"
            className="w-full sm:w-auto"
            onClick={isLastStep ? undefined : onNext}
          >
            {isLastStep ? (
              <BuildCvIcon name="download" className="h-4 w-4" />
            ) : null}
            {nextLabelByStep[currentStep]}
          </ProductButton>
        </div>
      </div>
    </ProductCard>
  );
}

function TextInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block text-start">
      <span className="mb-1.5 block text-[11.5px] font-bold text-[#526078] [html[data-theme='dark']_&]:text-white/58">
        {label}
      </span>

      <input
        className={styles.input}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function SmallAction({
  icon,
  label,
  tone = "default",
}: {
  icon: IconName;
  label: string;
  tone?: "default" | "soft";
}) {
  return (
    <ProductButton
      variant={tone === "soft" ? "secondary" : "neutral"}
      size="sm"
      className="h-8 text-[11.5px]"
    >
      <BuildCvIcon name={icon} className="h-3.5 w-3.5" />
      {label}
    </ProductButton>
  );
}
