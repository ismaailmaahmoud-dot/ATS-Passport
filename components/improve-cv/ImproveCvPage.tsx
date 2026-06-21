"use client";

import { useMemo, useState } from "react";
import { ProductPageShell } from "@/components/product/shared/ProductPageShell";
import { suggestions } from "./data";
import { ImproveCvComparison } from "./ImproveCvComparison";
import { ImproveCvHeader } from "./ImproveCvHeader";
import { ImproveCvRecommendations } from "./ImproveCvRecommendations";
import {
  ImproveCvContextStrip,
  ImproveCvScoreLiftCard,
} from "./ImproveCvScore";
import type { SuggestionStatus } from "./types";
import styles from "./css/ImproveCvPage.module.css";

export function ImproveCvPage() {
  const [statuses, setStatuses] = useState<Record<string, SuggestionStatus>>(
    {},
  );

  const safeSuggestions = useMemo(
    () => suggestions.filter((item) => !requiresHonestyCheck(item.id)),
    [],
  );

  const appliedSuggestions = useMemo(
    () => suggestions.filter((item) => statuses[item.id] === "applied"),
    [statuses],
  );

  const skippedSuggestions = useMemo(
    () => suggestions.filter((item) => statuses[item.id] === "skipped"),
    [statuses],
  );

  const currentScore = 62;
  const baseImprovedScore = 78;

  const extraLift = appliedSuggestions.reduce(
    (sum, item) => sum + item.lift,
    0,
  );

  const improvedScore = Math.min(94, baseImprovedScore + extraLift);
  const appliedCount = 3 + appliedSuggestions.length;

  const canImproveAll = safeSuggestions.some(
    (item) => statuses[item.id] !== "applied",
  );

  function updateSuggestion(id: string, status: SuggestionStatus) {
    setStatuses((current) => ({
      ...current,
      [id]: current[id] === status ? "idle" : status,
    }));
  }

  function applyAllSafeSuggestions() {
    setStatuses((current) => {
      const next = { ...current };

      safeSuggestions.forEach((item) => {
        next[item.id] = "applied";
      });

      return next;
    });
  }

  return (
    <main className={styles.improvePage}>
      <ProductPageShell size="wide">
        <ImproveCvHeader
          onImproveAll={applyAllSafeSuggestions}
          canImproveAll={canImproveAll}
        />

        <div className="mt-4 grid items-start gap-4">
          <ImproveCvScoreLiftCard
            currentScore={currentScore}
            improvedScore={improvedScore}
          />

          <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
            <div className="space-y-4">
              <ImproveCvContextStrip />

              <ImproveCvComparison
                currentScore={currentScore}
                improvedScore={improvedScore}
              />
            </div>

            <ImproveCvRecommendations
              appliedCount={appliedCount}
              skippedCount={skippedSuggestions.length}
              statuses={statuses}
              onUpdate={updateSuggestion}
            />
          </div>
        </div>
      </ProductPageShell>
    </main>
  );
}

function requiresHonestyCheck(id: string) {
  return id === "missing-keywords";
}
