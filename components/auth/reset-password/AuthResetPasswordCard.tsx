"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { zodResolver } from "@hookform/resolvers/zod";

import { AuthAlert } from "@/components/auth/shared/AuthAlert";
import { AuthButton } from "@/components/auth/shared/AuthButton";
import { AuthPasswordField } from "@/components/auth/shared/AuthPasswordField";
import { ShieldIcon } from "@/components/icons/AuthIcons";
import {
  createResetPasswordSchema,
  type ResetPasswordFormValues,
} from "@/lib/validations/auth";

export function AuthResetPasswordCard() {
  const router = useRouter();
  const { t } = useTranslation("app");

  const resetPasswordSchema = useMemo(() => createResetPasswordSchema(t), [t]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(values: ResetPasswordFormValues) {
    // TODO: connect reset password API later
    await new Promise((resolve) => setTimeout(resolve, 800));

    console.log("Reset password values:", values);

    router.push("/login");
  }

  return (
    <div className="w-full max-w-[500px] rounded-[24px] border border-[color:var(--auth-border)] bg-[var(--auth-card)] p-7 text-[color:var(--auth-text)] shadow-2xl shadow-[var(--auth-shadow)] backdrop-blur-2xl">
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-[#ff7b86]/20 bg-[var(--auth-accent-soft)] text-[color:var(--auth-accent)]">
        <ShieldIcon />
      </div>

      <div className="mt-5 text-center">
        <h2 className="text-[32px] font-bold leading-tight tracking-[-0.055em] text-[color:var(--auth-text)]">
          {t("auth.reset.title")}
        </h2>

        <p className="mt-2 text-[14px] leading-6 text-[color:var(--auth-muted)]">
          {t("auth.reset.subtitle")}
        </p>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 space-y-5"
      >
        <AuthPasswordField
          label={t("auth.fields.newPassword")}
          placeholder={t("auth.placeholders.newPassword")}
          error={errors.password?.message}
          {...register("password")}
        />

        <AuthPasswordField
          label={t("auth.fields.confirmNewPassword")}
          placeholder={t("auth.placeholders.confirmNewPassword")}
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        <AuthButton type="submit" isLoading={isSubmitting}>
          {t("auth.reset.submit")}
        </AuthButton>
      </form>

      <div className="mt-6">
        <AuthAlert>{t("auth.reset.note")}</AuthAlert>
      </div>

      <div className="mt-6 h-px bg-[var(--auth-divider)]" />

      <p className="mt-5 text-center text-[13px] text-[color:var(--auth-muted)]">
        {t("auth.reset.backText")}{" "}
        <Link
          href="/login"
          className="font-semibold text-[color:var(--auth-accent)] transition hover:text-[#ff9aa5]"
        >
          {t("auth.reset.back")}
        </Link>
      </p>
    </div>
  );
}
