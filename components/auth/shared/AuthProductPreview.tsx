"use client";

import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { FileIcon, JobIcon, ShieldIcon } from "@/components/icons/AuthIcons";

const matchBars = [
  {
    labelKey: "auth.productPreview.matchBars.skills",
    value: "85%",
  },
  {
    labelKey: "auth.productPreview.matchBars.experience",
    value: "78%",
  },
  {
    labelKey: "auth.productPreview.matchBars.keywords",
    value: "72%",
  },
];

const missingKeywords = ["Testing", "Tailwind CSS"];

export function AuthProductPreview() {
  const { t } = useTranslation("app");

  return (
    <div className="mt-6 rounded-[24px] border border-[color:var(--auth-border-strong)] bg-[var(--auth-card)] p-4 shadow-2xl shadow-[var(--auth-shadow)] backdrop-blur-2xl">
      <div className="grid grid-cols-[1fr_58px_1fr] items-center gap-4">
        <PreviewFileCard
          icon={<FileIcon />}
          title={t("auth.productPreview.cv.title")}
          name={t("auth.productPreview.cv.name")}
          meta={t("auth.productPreview.cv.meta")}
          status={t("auth.productPreview.cv.status")}
        />

        <div className="grid h-11 w-11 place-items-center justify-self-center rounded-full border border-[color:var(--auth-border)] bg-[var(--auth-card-strong)] text-[13px] font-bold text-[color:var(--auth-text)] shadow-[0_10px_30px_rgba(15,23,42,0.10)]">
          VS
        </div>

        <PreviewFileCard
          icon={<JobIcon />}
          title={t("auth.productPreview.job.title")}
          name={t("auth.productPreview.job.name")}
          meta={t("auth.productPreview.job.meta")}
          status={t("auth.productPreview.job.status")}
        />
      </div>

      <div className="mt-4 grid grid-cols-[0.78fr_1fr] overflow-hidden rounded-[18px] border border-[color:var(--auth-border)] bg-[var(--auth-card-soft)]">
        <div className="border-e border-[color:var(--auth-border)] p-5">
          <p className="text-[13px] font-semibold text-[color:var(--auth-text)]">
            {t("auth.productPreview.score.title")}
          </p>

          <div className="mt-5 flex items-center gap-4">
            <div>
              <p className="text-[48px] font-black leading-none tracking-[-0.08em] text-[color:var(--auth-text)]">
                82%
              </p>

              <p className="mt-2 text-[13px] font-semibold text-[color:var(--auth-accent)]">
                {t("auth.productPreview.score.status")}
              </p>
            </div>

            <div
              className="relative h-[96px] w-[96px] rounded-full"
              style={{
                background:
                  "conic-gradient(var(--auth-accent) 0deg 296deg, var(--auth-divider) 296deg 360deg)",
              }}
            >
              <div className="absolute inset-[12px] rounded-full bg-[var(--auth-card-soft)]" />
            </div>
          </div>
        </div>

        <div className="space-y-4 p-5">
          {matchBars.map((item) => (
            <div key={item.labelKey}>
              <div className="mb-2 flex items-center justify-between text-[13px]">
                <div className="flex items-center gap-2.5 text-[color:var(--auth-muted)]">
                  <span className="grid h-6 w-6 place-items-center rounded-lg bg-[var(--auth-accent-soft)] text-[color:var(--auth-soft-muted)]">
                    <ShieldIcon />
                  </span>

                  {t(item.labelKey)}
                </div>

                <span className="font-medium text-[color:var(--auth-text)]">
                  {item.value}
                </span>
              </div>

              <div className="h-1.5 overflow-hidden rounded-full bg-[var(--auth-divider)]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#ff9aa5] to-[var(--auth-accent-strong)]"
                  style={{ width: item.value }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-[0.9fr_1.35fr] overflow-hidden rounded-[18px] border border-[color:var(--auth-border)] bg-[var(--auth-card-soft)]">
        <div className="border-e border-[color:var(--auth-border)] p-4">
          <div className="mb-4 flex items-center gap-2.5">
            <span className="text-[color:var(--auth-accent)]">♨</span>

            <p className="text-[13px] font-semibold text-[color:var(--auth-text)]">
              {t("auth.productPreview.missing.title")}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {missingKeywords.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#ff7b86]/18 bg-[var(--auth-accent-soft)] px-3 py-1.5 text-[12px] font-semibold text-[color:var(--auth-accent)]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="p-4">
          <div className="mb-4 flex items-center gap-2.5">
            <span className="text-[color:var(--auth-accent)]">✦</span>

            <p className="text-[13px] font-semibold text-[color:var(--auth-text)]">
              {t("auth.productPreview.recommendation.title")}
            </p>
          </div>

          <p className="max-w-[410px] text-[13px] leading-6 text-[color:var(--auth-muted)]">
            {t("auth.productPreview.recommendation.desc")}
          </p>
        </div>
      </div>
    </div>
  );
}

type PreviewFileCardProps = {
  icon: ReactNode;
  title: string;
  name: string;
  meta: string;
  status: string;
};

function PreviewFileCard({
  icon,
  title,
  name,
  meta,
  status,
}: PreviewFileCardProps) {
  return (
    <div className="rounded-[17px] border border-[color:var(--auth-border)] bg-[var(--auth-card-strong)] p-4 shadow-xl shadow-[var(--auth-shadow)]">
      <div className="flex items-center gap-3">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-[13px] bg-gradient-to-br from-[var(--auth-accent)] to-[var(--auth-accent-strong)] text-white shadow-lg shadow-[#d94b5f]/20">
          {icon}
        </div>

        <div>
          <p className="text-[13px] font-semibold text-[color:var(--auth-text)]">
            {title}
          </p>

          <p className="mt-1.5 text-[13px] text-[color:var(--auth-muted)]">
            {name}
          </p>

          <p className="mt-1.5 text-[11px] text-[color:var(--auth-soft-muted)]">
            {meta}{" "}
            <span className="mx-1 text-[color:var(--auth-soft-muted)]">•</span>
            <span className="font-medium text-emerald-400">{status}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
