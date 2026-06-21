"use client";

import { useTranslation } from "react-i18next";
import { ProductCard } from "@/components/product/shared/ProductCard";
import { analyzeSteps } from "./data";

type StepNumber = 1 | 2 | 3;

type AnalyzeStepsBarProps = {
  currentStep?: StepNumber;
};

export function AnalyzeStepsBar({ currentStep = 1 }: AnalyzeStepsBarProps) {
  const { t } = useTranslation("app");

  return (
    <ProductCard className="px-4 py-3">
      <div className="relative mx-auto max-w-[520px]">
        <div className="absolute inset-inline-[50px] top-[14px] h-px bg-[color:var(--analyze-border-strong)]" />

        <div className="relative grid grid-cols-3 gap-0">
          {analyzeSteps.map((step) => {
            const isActive = step.number === currentStep;
            const isCompleted = step.number < currentStep;
            const isPassedOrActive = isCompleted || isActive;

            return (
              <div
                key={step.number}
                className="flex flex-col items-center text-center"
              >
                <span
                  aria-current={isActive ? "step" : undefined}
                  className={`relative z-10 flex h-[29px] w-[29px] items-center justify-center rounded-full text-[11.5px] font-semibold transition ${
                    isPassedOrActive
                      ? "bg-[color:var(--analyze-accent)] text-white shadow-[0_6px_14px_rgba(255,95,114,0.18)]"
                      : "border border-[color:var(--analyze-border-strong)] bg-[var(--analyze-card)] text-[color:var(--analyze-muted)]"
                  }`}
                >
                  {step.number}
                </span>

                <p
                  className={`mt-1.5 max-w-[96px] text-[10.5px] font-semibold leading-4 tracking-[-0.01em] transition ${
                    isActive
                      ? "text-[color:var(--analyze-text)]"
                      : isCompleted
                        ? "text-[color:var(--analyze-accent-strong)]"
                        : "text-[color:var(--analyze-muted)]"
                  }`}
                >
                  {t(step.titleKey, {
                    defaultValue: step.defaultTitle,
                  })}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </ProductCard>
  );
}
