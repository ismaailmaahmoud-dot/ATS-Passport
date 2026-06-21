import type { ReactNode } from "react";

export type HomeIconName =
  | "spark"
  | "check"
  | "upload"
  | "doc"
  | "pdf"
  | "search"
  | "chart"
  | "target"
  | "report"
  | "score"
  | "keyword"
  | "shield"
  | "gap"
  | "action"
  | "compare"
  | "lock"
  | "magic"
  | "arrowRight";

export type TranslatedText = {
  key: string;
  defaultValue: string;
};

export type NavItem = TranslatedText & {
  href: string;
};

export type TrustNote = TranslatedText;

export type ScoreBarItem = TranslatedText & {
  value: number;
};

export type HomeCardItem = {
  title: TranslatedText;
  description: TranslatedText;
  icon: HomeIconName;
};

export type StepItem = HomeCardItem;

export type AnalysisMetric = {
  label: TranslatedText;
  value: string;
  status: TranslatedText;
};

export type SkillChip = TranslatedText;

export type ComparisonRow = {
  required: TranslatedText;
  found: TranslatedText;
  status: "matched" | "weak" | "missing";
};

export type PricingCard = {
  name: TranslatedText;
  price: string;
  description: TranslatedText;
  items: TranslatedText[];
  highlighted?: boolean;
};

export type FaqItem = {
  question: TranslatedText;
  answer: TranslatedText;
};

export type FooterGroup = {
  title: TranslatedText;
  links: Array<TranslatedText & { href: string }>;
};

export type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "center" | "start";
  action?: ReactNode;
};
