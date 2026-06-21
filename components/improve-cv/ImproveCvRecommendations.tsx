"use client";

import Link from "next/link";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ProductButton } from "@/components/product/shared/ProductButton";
import { ProductCard } from "@/components/product/shared/ProductCard";
import { ProductIconBadge } from "@/components/product/shared/ProductIconBadge";
import { ProductProgressBar } from "@/components/product/shared/ProductProgressBar";
import { ProductStatusPill } from "@/components/product/shared/ProductStatusPill";
import { suggestions } from "./data";
import { ImproveCvIcon } from "./ImproveCvIcons";
import type {
  Suggestion,
  SuggestionStatus,
  SuggestionTone,
  TruthStatus,
} from "./types";
import styles from "./css/ImproveCvPage.module.css";

type ImproveCvRecommendationsProps = {
  appliedCount: number;
  skippedCount: number;
  statuses: Record<string, SuggestionStatus>;
  onUpdate: (id: string, status: SuggestionStatus) => void;
};

export function ImproveCvRecommendations({
  appliedCount,
  skippedCount,
  statuses,
  onUpdate,
}: ImproveCvRecommendationsProps) {
  const { t } = useTranslation("app");
  const [showAll, setShowAll] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [verificationId, setVerificationId] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [truthStatuses, setTruthStatuses] = useState<
    Record<string, TruthStatus>
  >({});

  const visibleSuggestions = showAll ? suggestions : suggestions.slice(0, 3);
  const progressValue = Math.min(100, (appliedCount / 7) * 100);

  function updateDraft(id: string, value: string) {
    setDrafts((current) => ({
      ...current,
      [id]: value,
    }));
  }

  function requestApply(suggestion: Suggestion) {
    const truthStatus = truthStatuses[suggestion.id];

    if (
      requiresHonestyCheck(suggestion.id) &&
      !isTruthStatusApproved(truthStatus)
    ) {
      setVerificationId(suggestion.id);
      setEditingId(null);
      return;
    }

    onUpdate(suggestion.id, "applied");
  }

  function saveTruthDecision(suggestion: Suggestion, status: TruthStatus) {
    setTruthStatuses((current) => ({
      ...current,
      [suggestion.id]: status,
    }));

    if (status === "project" || status === "learned") {
      onUpdate(suggestion.id, "applied");
      setVerificationId(null);
      return;
    }

    if (status === "none") {
      onUpdate(suggestion.id, "skipped");
      setVerificationId(null);
      return;
    }

    setVerificationId(null);
  }

  return (
    <aside className="space-y-4 xl:sticky xl:top-20">
      <ProductCard className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[16px] font-extrabold tracking-[-0.02em] text-[#121827] [html[data-theme='dark']_&]:text-white">
              {t("improveCv.recommendations.title", {
                defaultValue: "Recommended edits",
              })}
            </h2>

            <p className="mt-1.5 text-[12px] font-medium leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
              {t("improveCv.recommendations.description", {
                defaultValue:
                  "Apply only the changes that honestly match your real experience.",
              })}
            </p>
          </div>

          <ProductStatusPill tone="emerald">
            {Math.round(progressValue)}%
          </ProductStatusPill>
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between gap-3 text-[12px] font-bold text-[#526078] [html[data-theme='dark']_&]:text-white/58">
            <span>
              {t("improveCv.recommendations.appliedCount", {
                defaultValue: "{{count}} of 7 applied",
                count: appliedCount,
              })}
            </span>

            {skippedCount ? (
              <span>
                {t("improveCv.recommendations.skippedCount", {
                  defaultValue: "{{count}} skipped",
                  count: skippedCount,
                })}
              </span>
            ) : null}
          </div>

          <ProductProgressBar
            value={progressValue}
            tone="emerald"
            className="mt-2.5"
          />
        </div>

        <div className="mt-4 space-y-3">
          {visibleSuggestions.map((suggestion) => (
            <SuggestionCard
              key={suggestion.id}
              suggestion={suggestion}
              status={statuses[suggestion.id] ?? "idle"}
              truthStatus={truthStatuses[suggestion.id]}
              isEditing={editingId === suggestion.id}
              isVerifying={verificationId === suggestion.id}
              draftValue={
                drafts[suggestion.id] ?? getSuggestionPreview(suggestion.id)
              }
              onDraftChange={(value) => updateDraft(suggestion.id, value)}
              onToggleEdit={() => {
                setVerificationId(null);
                setEditingId((current) =>
                  current === suggestion.id ? null : suggestion.id,
                );
              }}
              onCloseEdit={() => setEditingId(null)}
              onApply={() => requestApply(suggestion)}
              onSkip={() => onUpdate(suggestion.id, "skipped")}
              onTruthSelect={(status) => saveTruthDecision(suggestion, status)}
            />
          ))}
        </div>

        <ProductButton
          type="button"
          variant="neutral"
          size="sm"
          className="mt-4 w-full"
          onClick={() => setShowAll((current) => !current)}
        >
          {showAll
            ? t("improveCv.recommendations.showLess", {
                defaultValue: "Show less",
              })
            : t("improveCv.recommendations.viewAll", {
                defaultValue: "View all suggestions",
              })}

          <ImproveCvIcon
            name={showAll ? "arrowLeft" : "arrowRight"}
            className="h-4 w-4"
          />
        </ProductButton>
      </ProductCard>

      <NextActionCard appliedCount={appliedCount} />
    </aside>
  );
}

function SuggestionCard({
  suggestion,
  status,
  truthStatus,
  isEditing,
  isVerifying,
  draftValue,
  onDraftChange,
  onToggleEdit,
  onCloseEdit,
  onApply,
  onSkip,
  onTruthSelect,
}: {
  suggestion: Suggestion;
  status: SuggestionStatus;
  truthStatus?: TruthStatus;
  isEditing: boolean;
  isVerifying: boolean;
  draftValue: string;
  onDraftChange: (value: string) => void;
  onToggleEdit: () => void;
  onCloseEdit: () => void;
  onApply: () => void;
  onSkip: () => void;
  onTruthSelect: (status: TruthStatus) => void;
}) {
  const { t } = useTranslation("app");

  const isApplied = status === "applied";
  const isSkipped = status === "skipped";
  const needsCheck = requiresHonestyCheck(suggestion.id);
  const approvedByTruth = isTruthStatusApproved(truthStatus);

  return (
    <article
      className={`${styles.suggestionCard} rounded-[12px] p-3 transition ${
        isApplied
          ? "border-emerald-300 bg-emerald-50/70 ring-1 ring-emerald-500 [html[data-theme='dark']_&]:border-emerald-400/20 [html[data-theme='dark']_&]:bg-emerald-400/10"
          : ""
      } ${
        isSkipped
          ? "border-amber-200 bg-amber-50/50 opacity-75 [html[data-theme='dark']_&]:border-amber-400/20 [html[data-theme='dark']_&]:bg-amber-400/10"
          : ""
      } ${
        isEditing || isVerifying
          ? "border-[#ff5f72]/40 ring-1 ring-[#ff5f72]/30"
          : ""
      }`}
    >
      <div className="flex gap-3">
        <ProductIconBadge tone={getSuggestionTone(suggestion.tone)} size="sm">
          <ImproveCvIcon name={suggestion.icon} className="h-4 w-4" />
        </ProductIconBadge>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[12.5px] font-bold leading-5 text-[#121827] [html[data-theme='dark']_&]:text-white">
              {t(`improveCv.suggestions.${suggestion.titleKey}`, {
                defaultValue: suggestion.title,
              })}
            </h3>

            <span
              className={`shrink-0 whitespace-nowrap text-[10.5px] font-bold ${
                suggestion.impact === "High impact"
                  ? "text-emerald-700 [html[data-theme='dark']_&]:text-emerald-300"
                  : "text-amber-700 [html[data-theme='dark']_&]:text-amber-300"
              }`}
            >
              +{suggestion.lift}% ·{" "}
              {t(`improveCv.impacts.${suggestion.impactKey}`, {
                defaultValue: suggestion.impact,
              })}
            </span>
          </div>

          <p className="mt-1.5 text-[11.5px] font-medium leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
            {t(`improveCv.suggestions.${suggestion.descriptionKey}`, {
              defaultValue: suggestion.description,
            })}
          </p>

          {needsCheck ? <HonestyMiniStatus truthStatus={truthStatus} /> : null}

          {isApplied ? (
            <p className="mt-2 text-[11px] font-bold text-emerald-700 [html[data-theme='dark']_&]:text-emerald-300">
              Applied to the improvement preview.
            </p>
          ) : null}

          {isSkipped ? (
            <p className="mt-2 text-[11px] font-bold text-amber-700 [html[data-theme='dark']_&]:text-amber-300">
              Skipped for now. You can apply it later.
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <ProductButton
          type="button"
          variant={isApplied ? "successSoft" : "primary"}
          size="sm"
          className="min-w-0"
          onClick={onApply}
        >
          {isApplied
            ? t("improveCv.actions.applied", { defaultValue: "Applied" })
            : needsCheck && !approvedByTruth
              ? t("improveCv.actions.review", { defaultValue: "Review" })
              : t("improveCv.actions.apply", { defaultValue: "Apply" })}
        </ProductButton>

        <ProductButton
          type="button"
          variant={isEditing ? "secondary" : "neutral"}
          size="sm"
          className="min-w-0"
          onClick={onToggleEdit}
          aria-expanded={isEditing}
        >
          {isEditing
            ? t("improveCv.actions.editing", { defaultValue: "Editing" })
            : t("improveCv.actions.edit", { defaultValue: "Edit" })}
        </ProductButton>

        <ProductButton
          type="button"
          variant={isSkipped ? "warningSoft" : "neutral"}
          size="sm"
          className="min-w-0"
          onClick={onSkip}
        >
          {isSkipped
            ? t("improveCv.actions.skipped", { defaultValue: "Skipped" })
            : t("improveCv.actions.skip", { defaultValue: "Skip" })}
        </ProductButton>
      </div>

      {isVerifying ? (
        <InlineHonestyCheck
          onTruthSelect={onTruthSelect}
          onCancel={() => onTruthSelect("unsure")}
        />
      ) : null}

      {isEditing ? (
        <InlineEditPreview
          suggestion={suggestion}
          value={draftValue}
          onChange={onDraftChange}
          onClose={onCloseEdit}
          onApply={onApply}
        />
      ) : null}
    </article>
  );
}

function HonestyMiniStatus({ truthStatus }: { truthStatus?: TruthStatus }) {
  const data = getTruthStatusDisplay(truthStatus);

  return (
    <div className="mt-2 flex items-start gap-2 rounded-[10px] border border-[#dde5ee] bg-[#fbfdff] px-2.5 py-2 [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035]">
      <ImproveCvIcon
        name={data.icon}
        className={`mt-0.5 h-3.5 w-3.5 ${data.iconClassName}`}
      />

      <div>
        <p className={`text-[10.5px] font-black ${data.className}`}>
          {data.label}
        </p>

        <p className="mt-0.5 text-[10.5px] font-semibold leading-4 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
          {data.description}
        </p>
      </div>
    </div>
  );
}

function InlineHonestyCheck({
  onTruthSelect,
  onCancel,
}: {
  onTruthSelect: (status: TruthStatus) => void;
  onCancel: () => void;
}) {
  return (
    <div className="mt-3 rounded-[12px] border border-emerald-200 bg-emerald-50/70 p-3 [html[data-theme='dark']_&]:border-emerald-400/20 [html[data-theme='dark']_&]:bg-emerald-400/10">
      <div className="flex items-start gap-2">
        <ProductIconBadge tone="emerald" size="sm">
          <ImproveCvIcon name="shield" className="h-4 w-4" />
        </ProductIconBadge>

        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.13em] text-emerald-700 [html[data-theme='dark']_&]:text-emerald-300">
            Honesty check
          </p>

          <h4 className="mt-1 text-[12.5px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
            Have you really used these keywords or skills?
          </h4>

          <p className="mt-1 text-[11.5px] font-semibold leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
            Choose the safest answer before adding them to your improved CV.
          </p>
        </div>
      </div>

      <div className="mt-3 grid gap-2">
        <TruthOptionButton
          label="Used in a project"
          description="Safe to add inside experience or project bullets."
          tone="emerald"
          onClick={() => onTruthSelect("project")}
        />

        <TruthOptionButton
          label="Learned only"
          description="Add carefully as learning, training, or coursework."
          tone="amber"
          onClick={() => onTruthSelect("learned")}
        />

        <TruthOptionButton
          label="Not applicable"
          description="Skip it and keep your CV honest."
          tone="rose"
          onClick={() => onTruthSelect("none")}
        />

        <TruthOptionButton
          label="Not sure"
          description="Keep it for manual review before applying."
          tone="slate"
          onClick={() => onTruthSelect("unsure")}
        />
      </div>

      <ProductButton
        type="button"
        variant="ghost"
        size="sm"
        className="mt-3 w-full"
        onClick={onCancel}
      >
        Keep for later
      </ProductButton>
    </div>
  );
}

function TruthOptionButton({
  label,
  description,
  tone,
  onClick,
}: {
  label: string;
  description: string;
  tone: "emerald" | "amber" | "rose" | "slate";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-[10px] border px-3 py-2 text-start transition ${getTruthOptionClass(
        tone,
      )}`}
    >
      <span className="block text-[11.5px] font-extrabold">{label}</span>
      <span className="mt-0.5 block text-[10.5px] font-semibold leading-4 opacity-75">
        {description}
      </span>
    </button>
  );
}

function InlineEditPreview({
  suggestion,
  value,
  onChange,
  onClose,
  onApply,
}: {
  suggestion: Suggestion;
  value: string;
  onChange: (value: string) => void;
  onClose: () => void;
  onApply: () => void;
}) {
  const { t } = useTranslation("app");

  return (
    <div className="mt-3 rounded-[12px] border border-[#ff5f72]/22 bg-[#fff7f8] p-3 [html[data-theme='dark']_&]:border-[#ff7b86]/18 [html[data-theme='dark']_&]:bg-[#ff7b86]/8">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.13em] text-[#d94b5f] [html[data-theme='dark']_&]:text-[#ff9aa5]">
            {t("improveCv.editPreview.eyebrow", {
              defaultValue: "Edit preview",
            })}
          </p>

          <p className="mt-1 text-[12px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
            {suggestion.title}
          </p>
        </div>

        <ProductButton
          type="button"
          variant="neutral"
          size="sm"
          onClick={onClose}
          aria-label="Close edit preview"
          className="h-8 w-8 px-0"
        >
          ×
        </ProductButton>
      </div>

      <div className="mt-3 rounded-[10px] border border-[#dde5ee] bg-white px-3 py-2 [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035]">
        <label
          htmlFor={`edit-${suggestion.id}`}
          className="text-[10px] font-black uppercase tracking-[0.12em] text-[#66758b] [html[data-theme='dark']_&]:text-white/45"
        >
          {t("improveCv.editPreview.suggestedWording", {
            defaultValue: "Suggested wording",
          })}
        </label>

        <textarea
          id={`edit-${suggestion.id}`}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          rows={5}
          className="mt-2 w-full resize-none rounded-[9px] border border-[#dde5ee] bg-[#fbfdff] px-3 py-2 text-[12px] font-semibold leading-5 text-[#121827] outline-none transition focus:border-[#ff5f72] focus:bg-white [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-white/78"
        />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <ProductButton
          type="button"
          variant="primary"
          size="sm"
          onClick={onApply}
        >
          {t("improveCv.editPreview.saveApply", {
            defaultValue: "Save & apply",
          })}
        </ProductButton>

        <ProductButton
          type="button"
          variant="neutral"
          size="sm"
          onClick={onClose}
        >
          {t("improveCv.editPreview.cancel", {
            defaultValue: "Cancel",
          })}
        </ProductButton>
      </div>
    </div>
  );
}

function NextActionCard({ appliedCount }: { appliedCount: number }) {
  const { t } = useTranslation("app");
  const isReady = appliedCount >= 5;

  return (
    <ProductCard variant="soft" className="p-4">
      <div className="flex items-start gap-3">
        <ProductIconBadge tone={isReady ? "emerald" : "rose"} size="md">
          <ImproveCvIcon
            name={isReady ? "check" : "lightbulb"}
            className="h-[18px] w-[18px]"
          />
        </ProductIconBadge>

        <div>
          <h2 className="text-[14px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
            {isReady
              ? t("improveCv.next.readyTitle", {
                  defaultValue: "Ready to generate",
                })
              : t("improveCv.next.title", {
                  defaultValue: "Next step",
                })}
          </h2>

          <p className="mt-1.5 text-[12px] font-medium leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
            {isReady
              ? t("improveCv.next.readyDescription", {
                  defaultValue:
                    "You have applied enough safe edits to generate an improved CV preview.",
                })
              : t("improveCv.next.description", {
                  defaultValue:
                    "Apply the honest edits, then rescan your CV against the same job description.",
                })}
          </p>
        </div>
      </div>

      {isReady ? (
        <Link
          href="/improve-cv/preview"
          className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-[10px] bg-[#ff5f72] px-4 text-[12.5px] font-bold text-white shadow-[0_6px_14px_rgba(255,95,114,0.16)] transition hover:bg-[#d94b5f]"
        >
          <ImproveCvIcon name="sparkles" className="h-4 w-4" />
          {t("improveCv.next.button", {
            defaultValue: "Generate improved CV",
          })}
        </Link>
      ) : (
        <ProductButton
          type="button"
          variant="neutral"
          size="md"
          className="mt-4 w-full"
          disabled
        >
          <ImproveCvIcon name="sparkles" className="h-4 w-4" />
          {t("improveCv.next.button", {
            defaultValue: "Generate improved CV",
          })}
        </ProductButton>
      )}

      {!isReady ? (
        <p className="mt-2 text-center text-[11px] font-semibold text-[#66758b] [html[data-theme='dark']_&]:text-white/45">
          Apply at least 5 safe edits to unlock generation.
        </p>
      ) : null}
    </ProductCard>
  );
}

function getSuggestionPreview(id: string) {
  if (id === "rewrite-summary") {
    return "Results-driven Product Manager with 3+ years of experience building user-centered fintech products, skilled in roadmapping, user research, SQL analysis, and cross-functional delivery.";
  }

  if (id === "quantify-achievements") {
    return "Led a cross-functional team of 6 to launch 4 product features and improve activation by 28%.";
  }

  if (id === "missing-keywords") {
    return "Added relevant JD keywords naturally: Product Strategy, Roadmapping, User Research, SQL, A/B Testing, and Stakeholder Management.";
  }

  return "Aligned experience bullets with the target Product Manager role by showing clearer ownership, product impact, and measurable delivery.";
}

function requiresHonestyCheck(id: string) {
  return id === "missing-keywords";
}

function isTruthStatusApproved(status?: TruthStatus) {
  return status === "project" || status === "learned";
}

function getTruthStatusDisplay(status?: TruthStatus) {
  if (status === "project") {
    return {
      label: "Safe to add",
      description: "Confirmed as practical experience.",
      icon: "check" as const,
      className:
        "text-emerald-700 [html[data-theme='dark']_&]:text-emerald-300",
      iconClassName:
        "text-emerald-700 [html[data-theme='dark']_&]:text-emerald-300",
    };
  }

  if (status === "learned") {
    return {
      label: "Add carefully",
      description: "Use learning/training wording only.",
      icon: "shield" as const,
      className: "text-amber-700 [html[data-theme='dark']_&]:text-amber-300",
      iconClassName:
        "text-amber-700 [html[data-theme='dark']_&]:text-amber-300",
    };
  }

  if (status === "none") {
    return {
      label: "Not applicable",
      description: "This should stay out of the improved CV.",
      icon: "lock" as const,
      className: "text-[#d94b5f] [html[data-theme='dark']_&]:text-[#ff9aa5]",
      iconClassName:
        "text-[#d94b5f] [html[data-theme='dark']_&]:text-[#ff9aa5]",
    };
  }

  if (status === "unsure") {
    return {
      label: "Needs review",
      description: "Confirm before applying this keyword edit.",
      icon: "shield" as const,
      className: "text-[#526078] [html[data-theme='dark']_&]:text-white/58",
      iconClassName: "text-[#526078] [html[data-theme='dark']_&]:text-white/58",
    };
  }

  return {
    label: "Honesty check required",
    description: "Review before adding new JD keywords.",
    icon: "shield" as const,
    className: "text-[#d94b5f] [html[data-theme='dark']_&]:text-[#ff9aa5]",
    iconClassName: "text-[#d94b5f] [html[data-theme='dark']_&]:text-[#ff9aa5]",
  };
}

function getTruthOptionClass(tone: "emerald" | "amber" | "rose" | "slate") {
  if (tone === "emerald") {
    return "border-emerald-200 bg-white text-emerald-700 hover:bg-emerald-50 [html[data-theme='dark']_&]:border-emerald-400/20 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-emerald-300";
  }

  if (tone === "amber") {
    return "border-amber-200 bg-white text-amber-700 hover:bg-amber-50 [html[data-theme='dark']_&]:border-amber-400/20 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-amber-300";
  }

  if (tone === "rose") {
    return "border-[#ff5f72]/22 bg-white text-[#d94b5f] hover:bg-[#fff7f8] [html[data-theme='dark']_&]:border-[#ff7b86]/18 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-[#ff9aa5]";
  }

  return "border-[#dde5ee] bg-white text-[#526078] hover:bg-[#f8fafc] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-white/58";
}

function getSuggestionTone(tone: SuggestionTone): "rose" | "emerald" | "amber" {
  if (tone === "emerald") return "emerald";
  if (tone === "amber") return "amber";
  return "rose";
}
