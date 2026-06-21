export type SuggestionStatus = "idle" | "applied" | "skipped";
export type TruthStatus = "project" | "learned" | "none" | "unsure";

export type IconName =
  | "arrowLeft"
  | "arrowRight"
  | "chart"
  | "check"
  | "edit"
  | "file"
  | "keywords"
  | "lightbulb"
  | "lock"
  | "shield"
  | "sparkles"
  | "swap"
  | "target"
  | "upload";

export type SuggestionTone = "rose" | "emerald" | "amber";

export type Suggestion = {
  id: string;
  titleKey: string;
  title: string;
  descriptionKey: string;
  description: string;
  impactKey: string;
  impact: "High impact" | "Medium impact";
  icon: IconName;
  tone: SuggestionTone;
  lift: number;
};
