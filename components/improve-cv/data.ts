import type { Suggestion } from "./types";

export const suggestions: Suggestion[] = [
  {
    id: "rewrite-summary",
    titleKey: "rewriteSummary",
    title: "Rewrite summary",
    descriptionKey: "rewriteSummaryDescription",
    description: "Make your summary clearer, stronger, and closer to the job.",
    impactKey: "highImpact",
    impact: "High impact",
    icon: "sparkles",
    tone: "rose",
    lift: 5,
  },
  {
    id: "quantify-achievements",
    titleKey: "quantifyAchievements",
    title: "Quantify achievements",
    descriptionKey: "quantifyAchievementsDescription",
    description: "Add numbers, scale, and measurable outcomes to your bullets.",
    impactKey: "highImpact",
    impact: "High impact",
    icon: "chart",
    tone: "emerald",
    lift: 4,
  },
  {
    id: "missing-keywords",
    titleKey: "missingKeywords",
    title: "Add missing JD keywords",
    descriptionKey: "missingKeywordsDescription",
    description: "Include relevant job description terms naturally.",
    impactKey: "mediumImpact",
    impact: "Medium impact",
    icon: "keywords",
    tone: "amber",
    lift: 3,
  },
  {
    id: "job-title-alignment",
    titleKey: "jobTitleAlignment",
    title: "Align with the target role",
    descriptionKey: "jobTitleAlignmentDescription",
    description: "Connect your experience to the Product Manager role.",
    impactKey: "mediumImpact",
    impact: "Medium impact",
    icon: "target",
    tone: "amber",
    lift: 2,
  },
];

export const keywordItems = [
  "Product Strategy",
  "Roadmapping",
  "User Research",
  "SQL",
  "A/B Testing",
  "Stakeholder Management",
];

export const scoreLiftBreakdown = [
  {
    key: "summary",
    label: "Summary rewrite",
    value: 5,
    tone: "rose",
    description: "Clearer target-role positioning.",
  },
  {
    key: "achievements",
    label: "Quantified achievements",
    value: 4,
    tone: "emerald",
    description: "More measurable product impact.",
  },
  {
    key: "keywords",
    label: "JD keywords",
    value: 3,
    tone: "amber",
    description: "Better keyword coverage.",
  },
  {
    key: "role",
    label: "Role alignment",
    value: 2,
    tone: "slate",
    description: "Closer Product Manager fit.",
  },
];

export const cvImprovementSignals = [
  {
    label: "Summary",
    before: "Generic",
    after: "Targeted",
  },
  {
    label: "Keywords",
    before: "Missing",
    after: "Added",
  },
  {
    label: "Achievements",
    before: "Basic",
    after: "Measured",
  },
  {
    label: "ATS clarity",
    before: "Readable",
    after: "Stronger",
  },
];

export const originalWeakSignals = [
  "Summary is too generic for the target Product Manager role.",
  "Important JD keywords are missing or underused.",
  "Experience bullets describe tasks without measurable outcomes.",
];

export const improvedStrongSignals = [
  "Summary now includes target role, domain, and seniority signal.",
  "Keywords are added naturally inside real CV sections.",
  "Experience bullets show scale, ownership, and measurable product impact.",
];
