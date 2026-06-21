import { useTranslation } from "react-i18next";
import { ProductButton } from "@/components/product/shared/ProductButton";
import { ProductCard } from "@/components/product/shared/ProductCard";
import { ProductIconBadge } from "@/components/product/shared/ProductIconBadge";
import { ProductStatusPill } from "@/components/product/shared/ProductStatusPill";
import { requiredSkillItems } from "./data";
import { BuildCvIcon } from "./BuildCvIcons";
import styles from "./css/BuildCvPage.module.css";

export function BuildCvSidebar() {
  return (
    <aside className="space-y-3 xl:sticky xl:top-20">
      <TargetJobCard />
      <MatchFocusCard />
      <NeedHelpCard />
    </aside>
  );
}

function TargetJobCard() {
  const { t } = useTranslation("app");

  return (
    <ProductCard className="p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ProductIconBadge tone="rose" size="sm">
            <BuildCvIcon name="target" className="h-4 w-4" />
          </ProductIconBadge>

          <h2 className="text-[13px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
            {t("buildCv.target.title", { defaultValue: "Target job" })}
          </h2>
        </div>

        <button
          type="button"
          className="text-[12px] font-bold text-[#d94b5f] transition hover:text-[#ff5f72] [html[data-theme='dark']_&]:text-[#ff9aa5]"
        >
          {t("buildCv.target.edit", { defaultValue: "Edit" })}
        </button>
      </div>

      <div className="mt-4">
        <h3 className="text-[18px] font-extrabold tracking-[-0.035em] text-[#121827] [html[data-theme='dark']_&]:text-white">
          {t("buildCv.target.role", { defaultValue: "Product Manager" })}
        </h3>

        <p className="mt-1.5 text-[12.5px] font-semibold leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
          {t("buildCv.target.company", {
            defaultValue: "TechNova Solutions",
          })}{" "}
          · {t("buildCv.target.location", { defaultValue: "London, UK" })}
        </p>

        <ProductStatusPill tone="slate" className="mt-3 h-auto py-1.5">
          {t("buildCv.target.type", { defaultValue: "Full-time" })}
        </ProductStatusPill>
      </div>

      <div className="my-4 h-px bg-[#dde5ee] [html[data-theme='dark']_&]:bg-white/10" />

      <p className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#526078] [html[data-theme='dark']_&]:text-white/58">
        {t("buildCv.target.requiredSkills", {
          defaultValue: "Top JD keywords",
        })}
      </p>

      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {requiredSkillItems.map((skill) => (
          <span
            key={skill.key}
            className="rounded-[8px] border border-[#dde5ee] bg-[#fbfdff] px-2.5 py-1.5 text-[11px] font-bold text-[#121827] [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-white"
          >
            {t(`buildCv.skills.${skill.key}`, {
              defaultValue: skill.label,
            })}
          </span>
        ))}
      </div>
    </ProductCard>
  );
}

function MatchFocusCard() {
  const { t } = useTranslation("app");

  const items = [
    {
      key: "requirements",
      label: t("buildCv.focus.requirements", {
        defaultValue: "Job requirements identified",
      }),
      done: true,
    },
    {
      key: "keywords",
      label: t("buildCv.focus.keywords", {
        defaultValue: "Important keywords selected",
      }),
      done: true,
    },
    {
      key: "summary",
      label: t("buildCv.focus.summary", {
        defaultValue: "Summary being improved",
      }),
      done: false,
    },
  ];

  return (
    <ProductCard className="p-4">
      <div className="flex items-start gap-3">
        <ProductIconBadge tone="rose" size="md">
          <BuildCvIcon name="fileText" className="h-[18px] w-[18px]" />
        </ProductIconBadge>

        <div>
          <h2 className="text-[15px] font-extrabold tracking-[-0.02em] text-[#121827] [html[data-theme='dark']_&]:text-white">
            {t("buildCv.focus.title", {
              defaultValue: "Match focus",
            })}
          </h2>

          <p className="mt-1.5 text-[12px] font-medium leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
            {t("buildCv.focus.description", {
              defaultValue:
                "Keep the CV aligned with the role without adding unnecessary sections.",
            })}
          </p>
        </div>
      </div>

      <div className="mt-4 space-y-2.5">
        {items.map((item) => (
          <div key={item.key} className="flex items-center gap-2.5">
            {item.done ? (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 [html[data-theme='dark']_&]:bg-emerald-400/10 [html[data-theme='dark']_&]:text-emerald-300">
                <BuildCvIcon name="check" className="h-3.5 w-3.5" />
              </span>
            ) : (
              <span className={styles.spinner} />
            )}

            <span className="text-[12px] font-semibold text-[#526078] [html[data-theme='dark']_&]:text-white/58">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </ProductCard>
  );
}

function NeedHelpCard() {
  const { t } = useTranslation("app");

  return (
    <ProductCard variant="soft" className="p-4">
      <div className="flex items-start gap-3">
        <ProductIconBadge tone="rose" size="sm" className="rounded-full">
          <BuildCvIcon name="question" className="h-4 w-4" />
        </ProductIconBadge>

        <div>
          <h2 className="text-[13px] font-extrabold text-[#121827] [html[data-theme='dark']_&]:text-white">
            {t("buildCv.help.title", { defaultValue: "Need help?" })}
          </h2>

          <p className="mt-1.5 text-[12px] font-medium leading-5 text-[#526078] [html[data-theme='dark']_&]:text-white/58">
            {t("buildCv.help.description", {
              defaultValue:
                "Use short tips and examples while editing each CV section.",
            })}
          </p>
        </div>
      </div>

      <ProductButton variant="neutral" size="sm" className="mt-3">
        {t("buildCv.help.button", { defaultValue: "View guide" })}
      </ProductButton>
    </ProductCard>
  );
}
