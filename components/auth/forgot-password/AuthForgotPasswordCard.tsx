"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { zodResolver } from "@hookform/resolvers/zod";

import { AuthAlert } from "@/components/auth/shared/AuthAlert";
import { AuthButton } from "@/components/auth/shared/AuthButton";
import { AuthField } from "@/components/auth/shared/AuthField";
import { MailIcon } from "@/components/icons/AuthIcons";
import {
  createForgotPasswordSchema,
  type ForgotPasswordFormValues,
} from "@/lib/validations/auth";

export function AuthForgotPasswordCard() {
  const router = useRouter();
  const { t } = useTranslation("app");

  const forgotPasswordSchema = useMemo(
    () => createForgotPasswordSchema(t),
    [t],
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(values: ForgotPasswordFormValues) {
    // TODO: connect forgot password API later
    await new Promise((resolve) => setTimeout(resolve, 800));

    console.log("Forgot password values:", values);

    router.push("/reset-password");
  }

  return (
    <div className="w-full max-w-[500px] rounded-[24px] border border-[color:var(--auth-border)] bg-[var(--auth-card)] p-7 text-[color:var(--auth-text)] shadow-2xl shadow-[var(--auth-shadow)] backdrop-blur-2xl">
      <div className="text-center">
        <h2 className="text-[32px] font-bold leading-tight tracking-[-0.055em] text-[color:var(--auth-text)]">
          {t("auth.forgot.title")}
        </h2>

        <p className="mt-2 text-[14px] leading-6 text-[color:var(--auth-muted)]">
          {t("auth.forgot.subtitle")}
        </p>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 space-y-5"
      >
        <AuthField
          label={t("auth.fields.email")}
          type="email"
          placeholder={t("auth.placeholders.email")}
          icon={<MailIcon />}
          error={errors.email?.message}
          {...register("email")}
        />

        <AuthButton type="submit" isLoading={isSubmitting}>
          {t("auth.forgot.submit")}
        </AuthButton>
      </form>

      <div className="mt-6">
        <AuthAlert>{t("auth.forgot.note")}</AuthAlert>
      </div>

      <div className="mt-6 h-px bg-[var(--auth-divider)]" />

      <p className="mt-5 text-center text-[13px] text-[color:var(--auth-muted)]">
        {t("auth.forgot.backText")}{" "}
        <Link
          href="/login"
          className="font-semibold text-[color:var(--auth-accent)] transition hover:text-[#ff9aa5]"
        >
          {t("auth.forgot.back")}
        </Link>
      </p>
    </div>
  );
}
