"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { zodResolver } from "@hookform/resolvers/zod";

import { AuthButton } from "@/components/auth/shared/AuthButton";
import { AuthField } from "@/components/auth/shared/AuthField";
import { AuthPasswordField } from "@/components/auth/shared/AuthPasswordField";
import { AuthServiceCards } from "@/components/auth/shared/AuthServiceCards";
import { MailIcon } from "@/components/icons/AuthIcons";
import {
  createLoginSchema,
  type LoginFormValues,
} from "@/lib/validations/auth";

export function AuthLoginCard() {
  const { t } = useTranslation("app");

  const loginSchema = useMemo(() => createLoginSchema(t), [t]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: LoginFormValues) {
    // TODO: connect login API later
    await new Promise((resolve) => setTimeout(resolve, 800));

    console.log("Login values:", values);

    // router.push("/analyze");
  }

  return (
    <div className="w-full max-w-[500px] rounded-[24px] border border-[color:var(--auth-border)] bg-[var(--auth-card)] p-7 text-[color:var(--auth-text)] shadow-2xl shadow-[var(--auth-shadow)] backdrop-blur-2xl">
      <div className="text-center">
        <h2 className="text-[32px] font-bold leading-tight tracking-[-0.055em] text-[color:var(--auth-text)]">
          {t("auth.login.title")}
        </h2>

        <p className="mt-2 text-[14px] text-[color:var(--auth-muted)]">
          {t("auth.login.subtitle")}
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

        <AuthPasswordField
          label={t("auth.fields.password")}
          placeholder={t("auth.placeholders.password")}
          error={errors.password?.message}
          rightLabel={
            <Link
              href="/forgot-password"
              className="text-[13px] font-semibold text-[color:var(--auth-accent)] transition hover:text-[#ff9aa5]"
            >
              {t("auth.links.forgotPassword")}
            </Link>
          }
          {...register("password")}
        />

        <AuthButton type="submit" isLoading={isSubmitting}>
          {t("auth.login.submit")}
        </AuthButton>
      </form>

      <div className="mt-7 h-px bg-[var(--auth-divider)]" />

      <p className="mt-5 text-center text-[13px] text-[color:var(--auth-muted)]">
        {t("auth.login.createAccountText")}{" "}
        <Link
          href="/register"
          className="font-semibold text-[color:var(--auth-accent)] transition hover:text-[#ff9aa5]"
        >
          {t("auth.login.createAccount")}
        </Link>
      </p>

      <AuthServiceCards />
    </div>
  );
}
