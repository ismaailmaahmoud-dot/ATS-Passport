"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";

type AuthOtpActionsProps = {
  isResending?: boolean;
  onResend?: () => void;
};

export function AuthOtpActions({
  isResending = false,
  onResend,
}: AuthOtpActionsProps) {
  const { t } = useTranslation("app");

  return (
    <>
      <div className="mt-6 h-px bg-[var(--auth-divider)]" />

      <div className="mt-5 flex items-center justify-center gap-4 text-[13px]">
        <button
          type="button"
          disabled={isResending}
          onClick={onResend}
          className="font-semibold text-[color:var(--auth-accent)] transition hover:text-[#ff9aa5] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isResending ? t("auth.otp.sending") : t("auth.otp.resend")}
        </button>

        <span className="h-1 w-1 rounded-full bg-[var(--auth-divider)]" />

        <Link
          href="/register"
          className="font-semibold text-[color:var(--auth-muted)] transition hover:text-[color:var(--auth-text)]"
        >
          {t("auth.otp.changeEmail")}
        </Link>
      </div>
    </>
  );
}
