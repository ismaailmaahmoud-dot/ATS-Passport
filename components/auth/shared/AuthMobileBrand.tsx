"use client";

import { useTranslation } from "react-i18next";
import { LogoIcon } from "@/components/icons/AuthIcons";

export function AuthMobileBrand() {
  const { t } = useTranslation("app");

  return (
    <div className="mb-7 flex items-center justify-center gap-3 lg:hidden">
      <LogoIcon />

      <div>
        <p className="text-[20px] font-bold tracking-[-0.04em]">
          {t("auth.brand.name")}
        </p>

        <p className="text-[12px] text-white/45">{t("auth.brand.workspace")}</p>
      </div>
    </div>
  );
}
