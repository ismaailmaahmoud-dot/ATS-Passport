import type { ComponentType, SVGProps } from "react";

export type TabKey =
  | "overview"
  | "matchDetails"
  | "missingSkills"
  | "missingKeywords"
  | "recommendations"
  | "improvedCv"
  | "history";

export type ScoreTone = "rose" | "amber" | "emerald";

export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export type ScoreItem = {
  key: string;
  title: string;
  score: number;
  status: string;
  description: string;
  tone: ScoreTone;
};

export type InfoList = {
  title: string;
  items: string[];
};

export type SkillPriority = "High" | "Medium" | "Low";

export type MissingSkillItem = {
  skill: string;
  category: string;
  priority: SkillPriority;
  whereToAdd: string;
  advice: string;
  evidenceHint: string;
  action: string;
};

export type KeywordPriority = "Critical" | "Important" | "Optional";

export type MissingKeywordItem = {
  keyword: string;
  found: number;
  expected: number;
  priority: KeywordPriority;
  placement: string;
  suggestion: string;
};

export type RecommendationImpact = "High impact" | "Medium impact";

export type RecommendationItem = {
  title: string;
  impact: RecommendationImpact;
  area: string;
  description: string;
  rewritePreview: string;
  actionLabel: string;
  nextStep: string;
};
