"use client";

import type { InputHTMLAttributes, ReactNode } from "react";
import { useState } from "react";
import { AuthField } from "@/components/auth/shared/AuthField";
import { EyeIcon, EyeOffIcon, LockIcon } from "@/components/icons/AuthIcons";

type AuthPasswordFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> & {
  label: string;
  placeholder: string;
  rightLabel?: ReactNode;
  error?: string;
};

export function AuthPasswordField({
  label,
  placeholder,
  rightLabel,
  error,
  ...inputProps
}: AuthPasswordFieldProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <AuthField
      {...inputProps}
      label={label}
      type={showPassword ? "text" : "password"}
      placeholder={placeholder}
      icon={<LockIcon />}
      rightLabel={rightLabel}
      error={error}
      endIcon={
        <button
          type="button"
          onClick={() => setShowPassword((current) => !current)}
          aria-label={showPassword ? "Hide password" : "Show password"}
          aria-pressed={showPassword}
          className="flex size-5 items-center justify-center text-[color:var(--auth-soft-muted)] transition hover:text-[color:var(--auth-text)]"
        >
          {showPassword ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      }
    />
  );
}
