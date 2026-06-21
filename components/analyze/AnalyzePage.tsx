"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { ProductPageShell } from "@/components/product/shared/ProductPageShell";
import { AnalysisPreviewPanel } from "@/components/analyze/AnalysisPreviewPanel";
import { AnalyzeHeader } from "@/components/analyze/AnalyzeHeader";
import { AnalyzeStartCard } from "@/components/analyze/AnalyzeStartCard";
import { AnalyzeStepsBar } from "@/components/analyze/AnalyzeStepsBar";
import { AnalyzeTermsNote } from "@/components/analyze/AnalyzeTermsNote";
import { CvUploadCard } from "@/components/analyze/CvUploadCard";
import { JobDescriptionCard } from "@/components/analyze/JobDescriptionCard";
import styles from "@/components/analyze/css/AnalyzePage.module.css";
import type { AnalysisStatus, UploadedCvFile } from "./types";

export type { AnalysisStatus, UploadedCvFile } from "./types";

export function AnalyzePage() {
  const { t } = useTranslation("app");
  const router = useRouter();

  const processingTimersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);
  const analysisTimersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);

  const [cvFile, setCvFile] = useState<UploadedCvFile | null>(null);
  const [jdText, setJdText] = useState("");

  const [processingStep, setProcessingStep] = useState<number>(-1);
  const [processingProgress, setProcessingProgress] = useState(0);

  const [analysisStatus, setAnalysisStatus] = useState<AnalysisStatus>("idle");
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [analysisRevealCount, setAnalysisRevealCount] = useState(0);

  function clearProcessingTimers() {
    processingTimersRef.current.forEach((timer) => clearTimeout(timer));
    processingTimersRef.current = [];
  }

  function clearAnalysisTimers() {
    analysisTimersRef.current.forEach((timer) => clearTimeout(timer));
    analysisTimersRef.current = [];
  }

  function handleFileSelect(file: File) {
    clearProcessingTimers();
    clearAnalysisTimers();

    setCvFile({
      name: file.name,
      size: file.size,
      type: file.type || "Unknown",
      uploadedAt: new Date().toISOString(),
    });

    setProcessingStep(0);
    setProcessingProgress(28);
    setAnalysisStatus("idle");
    setAnalysisProgress(0);
    setAnalysisRevealCount(0);

    processingTimersRef.current = [
      setTimeout(() => {
        setProcessingStep(1);
        setProcessingProgress(52);
      }, 900),
      setTimeout(() => {
        setProcessingStep(2);
        setProcessingProgress(78);
      }, 1800),
      setTimeout(() => {
        setProcessingStep(3);
        setProcessingProgress(100);
      }, 2800),
    ];
  }

  function handleRemoveFile() {
    clearProcessingTimers();
    clearAnalysisTimers();

    setCvFile(null);
    setProcessingStep(-1);
    setProcessingProgress(0);
    setAnalysisStatus("idle");
    setAnalysisProgress(0);
    setAnalysisRevealCount(0);
  }

  useEffect(() => {
    return () => {
      processingTimersRef.current.forEach((timer) => clearTimeout(timer));
      analysisTimersRef.current.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  const isFileReady = processingStep === 3;
  const isFileProcessing =
    cvFile !== null && processingStep >= 0 && processingStep < 3;

  const hasJobDescription = jdText.trim().length > 40;

  const canStart = useMemo(() => {
    return Boolean(cvFile && hasJobDescription && isFileReady);
  }, [cvFile, hasJobDescription, isFileReady]);

  const currentStep = useMemo<1 | 2 | 3>(() => {
    if (analysisStatus !== "idle") return 3;
    if (hasJobDescription && isFileReady) return 3;
    if (cvFile) return 2;
    return 1;
  }, [analysisStatus, cvFile, hasJobDescription, isFileReady]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canStart || analysisStatus === "analyzing") return;

    clearAnalysisTimers();

    setAnalysisStatus("analyzing");
    setAnalysisProgress(18);
    setAnalysisRevealCount(0);

    analysisTimersRef.current = [
      setTimeout(() => {
        setAnalysisProgress(42);
        setAnalysisRevealCount(1);
      }, 800),
      setTimeout(() => {
        setAnalysisProgress(65);
        setAnalysisRevealCount(2);
      }, 1600),
      setTimeout(() => {
        setAnalysisProgress(84);
        setAnalysisRevealCount(3);
      }, 2400),
      setTimeout(() => {
        setAnalysisProgress(100);
        setAnalysisRevealCount(4);
        setAnalysisStatus("done");
        router.push("/results");
      }, 3300),
    ];
  }

  function getActionHint() {
    if (!cvFile) {
      return t("analyze.start.hints.upload", {
        defaultValue: "Upload a CV first.",
      });
    }

    if (isFileProcessing) {
      return t("analyze.start.hints.reading", {
        defaultValue: "Reading your CV first...",
      });
    }

    if (!hasJobDescription) {
      return t("analyze.start.hints.jd", {
        defaultValue: "Add the job description.",
      });
    }

    if (canStart) {
      return t("analyze.start.hints.ready", {
        defaultValue: "It takes less than a minute.",
      });
    }

    return "";
  }

  return (
    <main className={styles.analyzePage}>
      <ProductPageShell
        size="wide"
        className={`${styles.container} py-5 sm:py-6 lg:py-7`}
      >
        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="min-w-0">
            <AnalyzeHeader />

            <div className="mt-4">
              <AnalyzeStepsBar currentStep={currentStep} />
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-4">
              <div className="space-y-4">
                <CvUploadCard
                  file={cvFile}
                  onFileSelect={handleFileSelect}
                  onRemoveFile={handleRemoveFile}
                  processingStep={processingStep}
                  processingProgress={processingProgress}
                />

                <JobDescriptionCard jdText={jdText} onJdChange={setJdText} />

                <AnalyzeStartCard
                  canStart={canStart}
                  analysisStatus={analysisStatus}
                  actionHint={getActionHint()}
                />

                <AnalyzeTermsNote />
              </div>
            </form>
          </div>

          <AnalysisPreviewPanel
            hasFile={Boolean(cvFile)}
            hasJobDescription={hasJobDescription}
            cvProcessingStep={processingStep}
            cvProcessingProgress={processingProgress}
            analysisStatus={analysisStatus}
            analysisProgress={analysisProgress}
            analysisRevealCount={analysisRevealCount}
          />
        </div>
      </ProductPageShell>
    </main>
  );
}
