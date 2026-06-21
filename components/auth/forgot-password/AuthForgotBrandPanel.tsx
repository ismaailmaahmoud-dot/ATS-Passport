"use client";

import { useTranslation } from "react-i18next";
import {
  LogoIcon,
  MailIcon,
  LockIcon,
  ShieldIcon,
} from "@/components/icons/AuthIcons";

const recoverySteps = [
  {
    titleKey: "auth.forgotBrand.steps.email.title",
    descKey: "auth.forgotBrand.steps.email.desc",
    icon: <MailIcon />,
  },
  {
    titleKey: "auth.forgotBrand.steps.link.title",
    descKey: "auth.forgotBrand.steps.link.desc",
    icon: <ShieldIcon />,
  },
  {
    titleKey: "auth.forgotBrand.steps.password.title",
    descKey: "auth.forgotBrand.steps.password.desc",
    icon: <LockIcon />,
  },
];

export function AuthForgotBrandPanel() {
  const { t } = useTranslation("app");

  return (
    <div className="relative hidden h-full px-10 py-7 lg:flex lg:flex-col xl:px-14">
      <header className="flex items-center">
        <div className="flex items-center gap-3">
          <LogoIcon />

          <p className="text-[23px] font-bold tracking-[-0.04em] text-[color:var(--auth-text)]">
            {t("auth.brand.name")}
          </p>
        </div>
      </header>

      <div className="flex flex-1 items-center">
        <div className="w-full max-w-[690px]">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#ff7b86]/20 bg-[var(--auth-accent-soft)] px-3.5 py-1.5 text-[13px] font-medium text-[color:var(--auth-accent)] shadow-lg shadow-[#d94b5f]/10">
            <span className="text-sm leading-none">✦</span>
            {t("auth.forgotBrand.badge")}
          </div>

          <h1 className="max-w-[610px] text-[38px] font-bold leading-[1.12] tracking-[-0.055em] text-[color:var(--auth-text)] xl:text-[42px]">
            {t("auth.forgotBrand.title")}
            <br />
            <span className="text-[color:var(--auth-accent)]">
              {t("auth.forgotBrand.highlight")}
            </span>
          </h1>

          <p className="mt-4 max-w-[540px] text-[15px] leading-7 text-[color:var(--auth-muted)]">
            {t("auth.forgotBrand.description")}
          </p>

          <div className="mt-6 rounded-[24px] border border-[color:var(--auth-border-strong)] bg-[var(--auth-card)] p-5 shadow-2xl shadow-[var(--auth-shadow)] backdrop-blur-2xl">
            <div className="rounded-[20px] border border-[color:var(--auth-border)] bg-[var(--auth-card-soft)] p-5">
              <div className="flex items-center gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] bg-gradient-to-br from-[var(--auth-accent)] to-[var(--auth-accent-strong)] text-white shadow-lg shadow-[#d94b5f]/20">
                  <ShieldIcon />
                </div>

                <div>
                  <p className="text-[14px] font-semibold text-[color:var(--auth-text)]">
                    {t("auth.forgotBrand.preview.title")}
                  </p>

                  <p className="mt-1.5 text-[13px] leading-6 text-[color:var(--auth-muted)]">
                    {t("auth.forgotBrand.preview.desc")}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 grid gap-3">
              {recoverySteps.map((step, index) => (
                <div
                  key={step.titleKey}
                  className="flex items-center gap-4 rounded-[18px] border border-[color:var(--auth-border)] bg-[var(--auth-card-strong)] p-4 shadow-xl shadow-[var(--auth-shadow)]"
                >
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-[13px] bg-[var(--auth-accent-soft)] text-[color:var(--auth-accent)]">
                    {step.icon}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[13px] font-semibold text-[color:var(--auth-text)]">
                        {t(step.titleKey)}
                      </p>

                      <span className="text-[11px] font-semibold text-[color:var(--auth-soft-muted)]">
                        0{index + 1}
                      </span>
                    </div>

                    <p className="mt-1 text-[12px] leading-5 text-[color:var(--auth-muted)]">
                      {t(step.descKey)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3 text-[13px] text-[color:var(--auth-soft-muted)]">
            <span className="text-[color:var(--auth-muted)]">
              <ShieldIcon />
            </span>

            <span>
              {t("auth.forgotBrand.footer.prefix")}{" "}
              <span className="font-semibold text-[color:var(--auth-accent)]">
                {t("auth.forgotBrand.footer.highlight")}
              </span>{" "}
              {t("auth.forgotBrand.footer.suffix")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
