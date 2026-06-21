"use client";

import { useTranslation } from "react-i18next";
import { AuthProductPreview } from "@/components/auth/shared/AuthProductPreview";
import { LogoIcon, ShieldIcon } from "@/components/icons/AuthIcons";

export function AuthLoginBrandPanel() {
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
            {t("auth.loginBrand.badge")}
          </div>

          <h1 className="max-w-[610px] text-[38px] font-bold leading-[1.12] tracking-[-0.055em] text-[color:var(--auth-text)] xl:text-[42px]">
            {t("auth.loginBrand.title")}
            <br />
            <span className="text-[color:var(--auth-accent)]">
              {t("auth.loginBrand.highlight")}
            </span>
          </h1>

          <p className="mt-4 max-w-[540px] text-[15px] leading-7 text-[color:var(--auth-muted)]">
            {t("auth.loginBrand.description")}
          </p>

          <AuthProductPreview />

          <div className="mt-6 flex items-center gap-3 text-[13px] text-[color:var(--auth-soft-muted)]">
            <span className="text-[color:var(--auth-muted)]">
              <ShieldIcon />
            </span>

            <span>
              {t("auth.loginBrand.footer.prefix")}{" "}
              <span className="font-semibold text-[color:var(--auth-accent)]">
                {t("auth.loginBrand.footer.highlight")}
              </span>{" "}
              {t("auth.loginBrand.footer.suffix")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
