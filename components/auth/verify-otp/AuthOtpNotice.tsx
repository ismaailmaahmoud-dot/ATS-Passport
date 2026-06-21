"use client";

import { useTranslation } from "react-i18next";
import { AuthAlert } from "@/components/auth/shared/AuthAlert";

type AuthOtpNoticeProps = {
  expiresIn?: string;
};

export function AuthOtpNotice({ expiresIn = "04:59" }: AuthOtpNoticeProps) {
  const { t } = useTranslation("app");

  return (
    <>
      <div className="mt-6">
        <AuthAlert>{t("auth.otp.notice")}</AuthAlert>
      </div>

      <div className="mt-6 flex items-center justify-center gap-2 text-[13px] text-[color:var(--auth-muted)]">
        <span>{t("auth.otp.expires")}</span>

        <span className="font-semibold text-[color:var(--auth-accent)]">
          {expiresIn}
        </span>
      </div>
    </>
  );
}
