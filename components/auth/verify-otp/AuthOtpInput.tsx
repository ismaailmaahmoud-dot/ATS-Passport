"use client";

import { useRef, useState } from "react";

const OTP_LENGTH = 6;

type AuthOtpInputProps = {
  label: string;
  error?: string;
  onChange?: (value: string) => void;
};

export function AuthOtpInput({ label, error, onChange }: AuthOtpInputProps) {
  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  function updateOtp(nextOtp: string[]) {
    setOtp(nextOtp);
    onChange?.(nextOtp.join(""));
  }

  function handleChange(value: string, index: number) {
    const digit = value.replace(/\D/g, "").slice(-1);

    const nextOtp = [...otp];
    nextOtp[index] = digit;

    updateOtp(nextOtp);

    if (digit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
      return;
    }

    if (event.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
      return;
    }

    if (event.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handlePaste(event: React.ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();

    const pasted = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH)
      .split("");

    if (!pasted.length) return;

    const nextOtp = Array(OTP_LENGTH).fill("");

    pasted.forEach((digit, index) => {
      nextOtp[index] = digit;
    });

    updateOtp(nextOtp);

    const nextIndex = Math.min(pasted.length, OTP_LENGTH - 1);
    inputRefs.current[nextIndex]?.focus();
  }

  return (
    <div>
      <label className="mb-3 block text-center text-[13px] font-semibold text-[color:var(--auth-text)]">
        {label}
      </label>

      <div className="grid grid-cols-6 gap-2.5">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(element) => {
              inputRefs.current[index] = element;
            }}
            value={digit}
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            maxLength={1}
            aria-label={`OTP digit ${index + 1}`}
            aria-invalid={Boolean(error)}
            onPaste={handlePaste}
            onChange={(event) => handleChange(event.target.value, index)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`h-[56px] rounded-2xl border bg-[var(--auth-input)] text-center text-[22px] font-bold text-[color:var(--auth-text)] outline-none transition placeholder:text-[color:var(--auth-soft-muted)] focus:bg-[var(--auth-input-focus)] focus:ring-4 ${
              error
                ? "border-red-400/50 focus:border-red-400/70 focus:ring-red-500/10"
                : "border-[color:var(--auth-border)] focus:border-[#ff7b86]/60 focus:ring-[#ff7b86]/10"
            }`}
          />
        ))}
      </div>

      {error ? (
        <p className="mt-2 text-center text-[12px] font-medium text-red-300">
          {error}
        </p>
      ) : null}
    </div>
  );
}
