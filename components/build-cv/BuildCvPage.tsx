"use client";

import { useMemo, useState } from "react";
import { ProductPageShell } from "@/components/product/shared/ProductPageShell";
import { BuildCvEditor } from "./BuildCvEditor";
import { BuildCvHeader } from "./BuildCvHeader";
import { BuildCvPreview } from "./BuildCvPreview";
import { BuildCvSidebar } from "./BuildCvSidebar";
import type { BuildStepKey, FormState } from "./types";
import styles from "./css/BuildCvPage.module.css";

export function BuildCvPage() {
  const [currentStep, setCurrentStep] = useState<BuildStepKey>("profile");

  const [form, setForm] = useState<FormState>({
    fullName: "Alex Johnson",
    title: "Product Manager",
    email: "alex.johnson@email.com",
    phone: "+44 7700 900123",
    location: "London, UK",
    linkedin: "linkedin.com/in/alexjohnson",
    website: "alexjohnson.com",
    headline: "Product Manager driving user-centered solutions and growth.",
  });

  const [summary, setSummary] = useState(
    "Product Manager with 6+ years of experience building data-driven digital products that improve user engagement and drive business growth. Skilled in product strategy, roadmapping, user research, A/B testing, and cross-functional collaboration. Proven track record of launching scalable features that deliver measurable impact.",
  );

  const summaryCount = useMemo(() => summary.length, [summary]);

  function updateField(name: keyof FormState, value: string) {
    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function updateSummary(value: string) {
    setSummary(value);
  }

  return (
    <main className={styles.buildPage}>
      <ProductPageShell size="wide">
        <BuildCvHeader />

        <div className="mt-5 grid items-start gap-4 xl:grid-cols-[252px_minmax(0,1fr)_360px] 2xl:grid-cols-[265px_minmax(0,1fr)_390px]">
          <BuildCvSidebar />

          <BuildCvEditor
            form={form}
            summary={summary}
            summaryCount={summaryCount}
            currentStep={currentStep}
            onStepChange={setCurrentStep}
            onFieldChange={updateField}
            onSummaryChange={updateSummary}
          />

          <BuildCvPreview
            form={form}
            summary={summary}
            currentStep={currentStep}
          />
        </div>
      </ProductPageShell>
    </main>
  );
}
