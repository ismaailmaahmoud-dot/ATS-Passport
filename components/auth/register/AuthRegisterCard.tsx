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
import { AuthPasswordField } from "@/components/auth/shared/AuthPasswordField";
import { MailIcon, UserIcon } from "@/components/icons/AuthIcons";
import {
  createRegisterSchema,
  type RegisterFormValues,
} from "@/lib/validations/auth";

export function AuthRegisterCard() {
  const router = useRouter();
  const { t } = useTranslation("app");

  const registerSchema = useMemo(() => createRegisterSchema(t), [t]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(values: RegisterFormValues) {
    // TODO: connect register API later
    await new Promise((resolve) => setTimeout(resolve, 800));

    console.log("Register values:", values);

    router.push("/verify-otp");
  }

  return (
    <div className="w-full max-w-[500px] rounded-[24px] border border-[color:var(--auth-border)] bg-[var(--auth-card)] p-7 text-[color:var(--auth-text)] shadow-2xl shadow-[var(--auth-shadow)] backdrop-blur-2xl">
      <div className="text-center">
        <h2 className="text-[32px] font-bold leading-tight tracking-[-0.055em] text-[color:var(--auth-text)]">
          {t("auth.register.title")}
        </h2>

        <p className="mt-2 text-[14px] text-[color:var(--auth-muted)]">
          {t("auth.register.subtitle")}
        </p>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="mt-7 space-y-4"
      >
        <AuthField
          label={t("auth.fields.fullName")}
          type="text"
          placeholder={t("auth.placeholders.fullName")}
          icon={<UserIcon />}
          error={errors.fullName?.message}
          {...register("fullName")}
        />

        <AuthField
          label={t("auth.fields.email")}
          type="email"
          placeholder={t("auth.placeholders.email")}
          icon={<MailIcon />}
          error={errors.email?.message}
          {...register("email")}
        />

        <AuthPasswordField
          label={t("auth.fields.password")}
          placeholder={t("auth.placeholders.createPassword")}
          error={errors.password?.message}
          {...register("password")}
        />

        <AuthPasswordField
          label={t("auth.fields.confirmPassword")}
          placeholder={t("auth.placeholders.confirmPassword")}
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        <AuthButton type="submit" isLoading={isSubmitting}>
          {t("auth.register.submit")}
        </AuthButton>
      </form>

      <div className="mt-6">
        <AuthAlert>{t("auth.register.note")}</AuthAlert>
      </div>

      <div className="mt-6 h-px bg-[var(--auth-divider)]" />

      <p className="mt-5 text-center text-[13px] text-[color:var(--auth-muted)]">
        {t("auth.register.loginText")}{" "}
        <Link
          href="/login"
          className="font-semibold text-[color:var(--auth-accent)] transition hover:text-[#ff9aa5]"
        >
          {t("auth.register.login")}
        </Link>
      </p>
    </div>
  );
}
