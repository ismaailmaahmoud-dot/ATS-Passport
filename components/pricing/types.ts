export type PlanKey = "free" | "pro" | "career";

export type TextItem = {
  key: string;
  defaultValue: string;
};

export type Plan = {
  key: PlanKey;
  label: TextItem;
  name: TextItem;
  description: TextItem;
  bestFor: TextItem;
  price: string;
  period: TextItem;
  billing?: TextItem;
  cta: TextItem;
  href: string;
  highlighted?: boolean;
  features: TextItem[];
};

export type ComparisonRow = {
  key: string;
  feature: TextItem;
  values: Record<PlanKey, TextItem>;
};

export type FaqItem = {
  question: TextItem;
  answer: TextItem;
};
