import Link from "next/link";
import { ProductCard } from "@/components/product/shared/ProductCard";
import { ProductIconBadge } from "@/components/product/shared/ProductIconBadge";
import { ProductStatusPill } from "@/components/product/shared/ProductStatusPill";
import {
  ResultsCheckIcon,
  ResultsSparklesIcon,
  ResultsTrendIcon,
} from "@/components/icons/ResultsIcons";
import { ScoreChip, TabSectionHeader } from "./ResultsTabShared";

const improvementSteps = [
  {
    title: "Rewrite summary",
    label: "Step 1",
    impact: "High impact",
    description:
      "Make the opening summary match the target role, tools, and business value more directly.",
  },
  {
    title: "Add missing keywords",
    label: "Step 2",
    impact: "High impact",
    description:
      "Place important JD keywords naturally inside experience bullets and skills, not as stuffing.",
  },
  {
    title: "Quantify bullets",
    label: "Step 3",
    impact: "High impact",
    description:
      "Turn responsibilities into measurable achievements with numbers, scope, or delivery impact.",
  },
];

const addedKeywords = [
  "React",
  "TypeScript",
  "REST APIs",
  "SaaS UI",
  "Performance",
  "Reusable components",
];

const improvementChecklist = [
  "Rewrite the professional summary for the target JD.",
  "Add missing keywords only where they match real experience.",
  "Improve 2–3 experience bullets with measurable outcomes.",
  "Keep the CV ATS-readable and avoid fake skills.",
  "Rescan after applying the edits to compare the new score.",
];

export function ResultsImprovedCvTab() {
  return (
    <section className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1fr)_370px]">
      <div className="space-y-4">
        <ProductCard className="overflow-hidden p-0">
          <div className="border-b border-[#dde5ee] bg-[linear-gradient(135deg,#fff7f8_0%,#ffffff_55%,#f8fbff_100%)] p-5 [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-[linear-gradient(135deg,rgba(255,123,134,0.12)_0%,rgba(255,255,255,0.035)_55%,rgba(255,255,255,0.02)_100%)]">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <TabSectionHeader
                eyebrow="Improved CV preview"
                title="See what your CV can become"
                description="This is a focused improvement plan based on the job description. The next page lets you apply, edit, or skip each suggestion before downloading the improved CV."
              />

              <div className="grid shrink-0 grid-cols-3 gap-2 rounded-[16px] border border-[#dde5ee] bg-white/80 p-2 shadow-[0_10px_28px_rgba(15,23,42,0.06)] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.04]">
                <ScoreChip label="Now" value="85%" />
                <ScoreChip label="After" value="92%" />
                <ScoreChip label="Lift" value="+7%" accent />
              </div>
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {improvementSteps.map((item) => (
                <ImprovementStepCard key={item.title} item={item} />
              ))}
            </div>
          </div>

          <div className="p-5">
            <div className="grid gap-4 lg:grid-cols-2">
              <CvPreviewColumn
                label="Current CV"
                tone="muted"
                title="Before improvements"
                summary="Frontend Developer with experience building web interfaces using React and JavaScript."
                bullets={[
                  "Built UI components for web pages.",
                  "Worked with APIs and handled frontend tasks.",
                  "Helped improve user experience across screens.",
                ]}
              />

              <CvPreviewColumn
                label="Improved CV"
                tone="accent"
                title="After targeted edits"
                summary="Frontend Developer specialized in React, TypeScript, and responsive SaaS interfaces, with experience building reusable components, integrating REST APIs, and improving user flows."
                bullets={[
                  "Built reusable React and TypeScript components for SaaS user flows, improving UI consistency across core product screens.",
                  "Integrated REST APIs with loading, empty, and error states to create smoother frontend experiences.",
                  "Improved interface quality through cleaner component structure, responsive layouts, and ATS-relevant keyword alignment.",
                ]}
              />
            </div>

            <div className="mt-5 rounded-[16px] border border-[#ff5f72]/20 bg-[#fff7f8] p-4 [html[data-theme='dark']_&]:border-[#ff7b86]/18 [html[data-theme='dark']_&]:bg-[#ff7b86]/8">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <p className="text-[11px] font-black uppercase tracking-[0.14em] text-[#d94b5f] [html[data-theme='dark']_&]:text-[#ff9aa5]">
                    Main improvement angle
                  </p>

                  <h3 className="mt-2 text-[16px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
                    Make the CV sound targeted, measurable, and ATS-readable.
                  </h3>

                  <p className="mt-2 max-w-3xl text-[13px] font-medium leading-6 text-[#526078] [html[data-theme='dark']_&]:text-white/60">
                    The goal is not to rewrite everything. The goal is to
                    improve the highest-impact parts: summary, keywords, and the
                    strongest experience bullets.
                  </p>
                </div>

                <ProductStatusPill tone="emerald" className="w-fit shrink-0">
                  Ready to improve
                </ProductStatusPill>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {addedKeywords.map((keyword) => (
                  <span
                    key={keyword}
                    className="rounded-[9px] border border-[#ff5f72]/20 bg-white px-3 py-1.5 text-[11.5px] font-extrabold text-[#d94b5f] [html[data-theme='dark']_&]:border-[#ff7b86]/20 [html[data-theme='dark']_&]:bg-white/[0.04] [html[data-theme='dark']_&]:text-[#ff9aa5]"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </ProductCard>

        <ProductCard className="p-5">
          <div className="grid gap-4 lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start">
            <div>
              <ProductIconBadge tone="emerald">
                <ResultsCheckIcon className="h-5 w-5" />
              </ProductIconBadge>

              <h3 className="mt-4 text-[18px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
                What happens next?
              </h3>

              <p className="mt-2 text-[13px] font-medium leading-6 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
                The Improve CV page will let the user review every suggested
                change before applying it.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {improvementChecklist.map((item) => (
                <div
                  key={item}
                  className="flex gap-2 rounded-[12px] border border-[#dde5ee] bg-[#fbfdff] px-3 py-3 [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035]"
                >
                  <ResultsCheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span className="text-[12px] font-semibold leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/62">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </ProductCard>
      </div>

      <aside className="space-y-4">
        <ProductCard variant="soft" className="p-5">
          <ProductIconBadge tone="rose">
            <ResultsTrendIcon className="h-5 w-5" />
          </ProductIconBadge>

          <h3 className="mt-4 text-[18px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
            Potential score lift
          </h3>

          <p className="mt-2 text-[13px] font-medium leading-6 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
            Applying the recommended edits can raise the estimated match score
            from 85% to around 92%.
          </p>

          <div className="mt-5 space-y-3">
            <ScoreLiftRow label="Current match" value="85%" />
            <ScoreLiftRow label="After fixes" value="92%" positive />
            <ScoreLiftRow label="Potential lift" value="+7%" accent />
          </div>

          <Link
            href="/improve-cv"
            className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[12px] bg-[#ff5f72] px-4 text-[13px] font-extrabold text-white shadow-[0_10px_24px_rgba(255,95,114,0.2)] transition hover:bg-[#d94b5f]"
          >
            Improve my CV with these fixes
            <ResultsSparklesIcon className="h-4 w-4" />
          </Link>

          <p className="mt-3 text-center text-[11.5px] font-medium leading-5 text-[#66758b] [html[data-theme='dark']_&]:text-white/45">
            You can apply, edit, or skip each suggestion before exporting.
          </p>
        </ProductCard>

        <ProductCard className="p-5">
          <ProductIconBadge tone="emerald">
            <ResultsCheckIcon className="h-5 w-5" />
          </ProductIconBadge>

          <h3 className="mt-4 text-[17px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
            Safe improvement rules
          </h3>

          <ul className="mt-4 space-y-3">
            {[
              "No fake skills.",
              "No keyword stuffing.",
              "Every added keyword should have real proof.",
              "Keep the CV clean and ATS-friendly.",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <ResultsCheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span className="text-[12px] font-semibold leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </ProductCard>
      </aside>
    </section>
  );
}

function ImprovementStepCard({
  item,
}: {
  item: {
    title: string;
    label: string;
    impact: string;
    description: string;
  };
}) {
  return (
    <div className="rounded-[14px] border border-[#dde5ee] bg-white p-4 shadow-[0_8px_18px_rgba(15,23,42,0.04)] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035]">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[10px] font-black uppercase tracking-[0.13em] text-[#ff5f72]">
          {item.label}
        </span>

        <ProductStatusPill tone="emerald" className="h-7 px-2.5 text-[10.5px]">
          {item.impact}
        </ProductStatusPill>
      </div>

      <h3 className="mt-3 text-[14px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
        {item.title}
      </h3>

      <p className="mt-2 text-[12px] font-medium leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
        {item.description}
      </p>
    </div>
  );
}

function CvPreviewColumn({
  label,
  tone,
  title,
  summary,
  bullets,
}: {
  label: string;
  tone: "muted" | "accent";
  title: string;
  summary: string;
  bullets: string[];
}) {
  const isAccent = tone === "accent";

  return (
    <div
      className={`rounded-[16px] border p-4 ${
        isAccent
          ? "border-[#ff5f72]/25 bg-[#fff7f8] [html[data-theme='dark']_&]:border-[#ff7b86]/18 [html[data-theme='dark']_&]:bg-[#ff7b86]/8"
          : "border-[#dde5ee] bg-[#fbfdff] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035]"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p
            className={`text-[10.5px] font-black uppercase tracking-[0.13em] ${
              isAccent
                ? "text-[#d94b5f] [html[data-theme='dark']_&]:text-[#ff9aa5]"
                : "text-[#66758b] [html[data-theme='dark']_&]:text-white/45"
            }`}
          >
            {label}
          </p>

          <h3 className="mt-2 text-[16px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
            {title}
          </h3>
        </div>

        {isAccent ? (
          <ProductStatusPill
            tone="emerald"
            className="h-7 px-2.5 text-[10.5px]"
          >
            Improved
          </ProductStatusPill>
        ) : (
          <ProductStatusPill tone="amber" className="h-7 px-2.5 text-[10.5px]">
            Needs focus
          </ProductStatusPill>
        )}
      </div>

      <div className="mt-4 rounded-[12px] border border-[#dde5ee] bg-white px-3 py-3 [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035]">
        <p className="text-[11px] font-black uppercase tracking-[0.12em] text-[#66758b] [html[data-theme='dark']_&]:text-white/45">
          Summary
        </p>

        <p className="mt-2 text-[12.5px] font-semibold leading-6 text-[#121827] [html[data-theme='dark']_&]:text-white/75">
          {summary}
        </p>
      </div>

      <div className="mt-3 space-y-2">
        {bullets.map((bullet) => (
          <div key={bullet} className="flex gap-2">
            <ResultsCheckIcon
              className={`mt-1 h-4 w-4 shrink-0 ${
                isAccent ? "text-emerald-600" : "text-[#94a3b8]"
              }`}
            />
            <p className="text-[12px] font-medium leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
              {bullet}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScoreLiftRow({
  label,
  value,
  positive = false,
  accent = false,
}: {
  label: string;
  value: string;
  positive?: boolean;
  accent?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-3 rounded-[12px] border px-3 py-3 ${
        accent
          ? "border-[#ff5f72]/25 bg-[#fff0f2] [html[data-theme='dark']_&]:border-[#ff7b86]/20 [html[data-theme='dark']_&]:bg-[#ff7b86]/10"
          : positive
            ? "border-emerald-200 bg-emerald-50/80 [html[data-theme='dark']_&]:border-emerald-400/20 [html[data-theme='dark']_&]:bg-emerald-400/10"
            : "border-[#dde5ee] bg-white [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035]"
      }`}
    >
      <span className="text-[11px] font-black uppercase tracking-[0.12em] text-[#66758b] [html[data-theme='dark']_&]:text-white/45">
        {label}
      </span>

      <strong
        className={`text-[15px] font-black ${
          accent
            ? "text-[#d94b5f] [html[data-theme='dark']_&]:text-[#ff9aa5]"
            : positive
              ? "text-emerald-700 [html[data-theme='dark']_&]:text-emerald-300"
              : "text-[#121827] [html[data-theme='dark']_&]:text-white"
        }`}
      >
        {value}
      </strong>
    </div>
  );
}
