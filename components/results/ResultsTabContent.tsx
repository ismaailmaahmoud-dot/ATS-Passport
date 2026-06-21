"use client";

import { ResultsHistoryTab } from "./tabs/ResultsHistoryTab";
import { ResultsImprovedCvTab } from "./tabs/ResultsImprovedCvTab";
import { ResultsMatchDetailsTab } from "./tabs/ResultsMatchDetailsTab";
import { ResultsMissingKeywordsTab } from "./tabs/ResultsMissingKeywordsTab";
import { ResultsMissingSkillsTab } from "./tabs/ResultsMissingSkillsTab";
import { ResultsRecommendationsTab } from "./tabs/ResultsRecommendationsTab";
import type { TabKey } from "./types";

export function ResultsTabContent({
  activeTab,
  onOpenTab,
}: {
  activeTab: TabKey;
  onOpenTab: (tab: TabKey) => void;
}) {
  if (activeTab === "matchDetails") {
    return <ResultsMatchDetailsTab onOpenTab={onOpenTab} />;
  }

  if (activeTab === "missingSkills") {
    return <ResultsMissingSkillsTab onOpenTab={onOpenTab} />;
  }

  if (activeTab === "missingKeywords") {
    return <ResultsMissingKeywordsTab onOpenTab={onOpenTab} />;
  }

  if (activeTab === "recommendations") {
    return <ResultsRecommendationsTab onOpenTab={onOpenTab} />;
  }

  if (activeTab === "improvedCv") {
    return <ResultsImprovedCvTab />;
  }

  if (activeTab === "history") {
    return <ResultsHistoryTab />;
  }

  return null;
}
