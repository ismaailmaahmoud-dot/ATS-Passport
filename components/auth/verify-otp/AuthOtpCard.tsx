"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { zodResolver } from "@hookform/resolvers/zod";

import { AuthButton } from "@/components/auth/shared/AuthButton";
import { MailIcon } from "@/components/icons/AuthIcons";
import { createOtpSchema, type OtpFormValues } from "@/lib/validations/auth";
import { AuthOtpActions } from "./AuthOtpActions";
import { AuthOtpInput } from "./AuthOtpInput";
import { AuthOtpNotice } from "./AuthOtpNotice";

const OTP_LENGTH = 6;

export function AuthOtpCard() {
  const router = useRouter();
  const { t } = useTranslation("app");

  const otpSchema = useMemo(() => createOtpSchema(t), [t]);

  const {
    control,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OtpFormValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      code: "",
    },
  });

  const otpCode = useWatch({
    control,
    name: "code",
  });

  const isOtpComplete = otpCode?.length === OTP_LENGTH;

  async function onSubmit(values: OtpFormValues) {
    // TODO: connect verify OTP API later
    await new Promise((resolve) => setTimeout(resolve, 800));

    console.log("OTP values:", values);

    router.push("/login");
  }

  return (
    <div className="w-full max-w-[500px] rounded-[24px] border border-[color:var(--auth-border)] bg-[var(--auth-card)] p-7 text-[color:var(--auth-text)] shadow-2xl shadow-[var(--auth-shadow)] backdrop-blur-2xl">
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-[#ff7b86]/20 bg-[var(--auth-accent-soft)] text-[color:var(--auth-accent)]">
        <MailIcon />
      </div>

      <div className="mt-5 text-center">
        <h2 className="text-[32px] font-bold leading-tight tracking-[-0.055em] text-[color:var(--auth-text)]">
          {t("auth.otp.title")}
        </h2>

        <p className="mt-2 text-[14px] leading-6 text-[color:var(--auth-muted)]">
          {t("auth.otp.subtitle")}
        </p>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 space-y-6"
      >
        <AuthOtpInput
          label={t("auth.otp.label")}
          error={errors.code?.message}
          onChange={(value) => {
            setValue("code", value, {
              shouldDirty: true,
              shouldValidate: value.length === OTP_LENGTH,
            });
          }}
        />

        <AuthButton
          type="submit"
          disabled={!isOtpComplete}
          isLoading={isSubmitting}
        >
          {t("auth.otp.submit")}
        </AuthButton>
      </form>

      <AuthOtpNotice />

      <AuthOtpActions />
    </div>
  );
}
