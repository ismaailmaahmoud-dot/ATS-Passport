import { z } from "zod";
import type { TFunction } from "i18next";

export function createLoginSchema(t: TFunction<"app">) {
  return z.object({
    email: z
      .string()
      .min(1, t("auth.validation.required"))
      .email(t("auth.validation.email")),
    password: z.string().min(1, t("auth.validation.required")),
  });
}

export function createRegisterSchema(t: TFunction<"app">) {
  return z
    .object({
      fullName: z
        .string()
        .min(1, t("auth.validation.required"))
        .min(2, t("auth.validation.nameMin")),
      email: z
        .string()
        .min(1, t("auth.validation.required"))
        .email(t("auth.validation.email")),
      password: z.string().min(8, t("auth.validation.passwordMin")),
      confirmPassword: z.string().min(1, t("auth.validation.required")),
    })
    .refine((data) => data.password === data.confirmPassword, {
      path: ["confirmPassword"],
      message: t("auth.validation.passwordMatch"),
    });
}

export function createForgotPasswordSchema(t: TFunction<"app">) {
  return z.object({
    email: z
      .string()
      .min(1, t("auth.validation.required"))
      .email(t("auth.validation.email")),
  });
}

export function createResetPasswordSchema(t: TFunction<"app">) {
  return z
    .object({
      password: z.string().min(8, t("auth.validation.passwordMin")),
      confirmPassword: z.string().min(1, t("auth.validation.required")),
    })
    .refine((data) => data.password === data.confirmPassword, {
      path: ["confirmPassword"],
      message: t("auth.validation.passwordMatch"),
    });
}

export function createOtpSchema(t: TFunction<"app">) {
  return z.object({
    code: z.string().regex(/^\d{6}$/, t("auth.validation.otpLength")),
  });
}

export type LoginFormValues = z.infer<ReturnType<typeof createLoginSchema>>;
export type RegisterFormValues = z.infer<
  ReturnType<typeof createRegisterSchema>
>;
export type ForgotPasswordFormValues = z.infer<
  ReturnType<typeof createForgotPasswordSchema>
>;
export type ResetPasswordFormValues = z.infer<
  ReturnType<typeof createResetPasswordSchema>
>;
export type OtpFormValues = z.infer<ReturnType<typeof createOtpSchema>>;
