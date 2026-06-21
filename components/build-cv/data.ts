import type { StepItem } from "./types";

export const stepItems: StepItem[] = [
  {
    key: "profile",
    label: "Profile",
  },
  {
    key: "summary",
    label: "Summary",
  },
  {
    key: "experience",
    label: "Experience",
  },
  {
    key: "export",
    label: "Export",
  },
];

export const requiredSkillItems = [
  {
    key: "productStrategy",
    label: "Product strategy",
  },
  {
    key: "abTesting",
    label: "A/B testing",
  },
  {
    key: "roadmapping",
    label: "Roadmapping",
  },
  {
    key: "stakeholderManagement",
    label: "Stakeholder management",
  },
];

export const previewSkillItems = [
  {
    key: "productStrategy",
    label: "Product Strategy",
  },
  {
    key: "roadmapping",
    label: "Roadmapping",
  },
  {
    key: "userResearch",
    label: "User Research",
  },
  {
    key: "abTesting",
    label: "A/B Testing",
  },
  {
    key: "growthMetrics",
    label: "Growth Metrics",
  },
  {
    key: "stakeholderManagement",
    label: "Stakeholder Management",
  },
  {
    key: "agileDelivery",
    label: "Agile Delivery",
  },
  {
    key: "dataAnalysis",
    label: "Data Analysis",
  },
];

export const summaryTipItems = [
  {
    key: "matchTitle",
    label: "Match the target job title where truthful.",
  },
  {
    key: "impact",
    label: "Mention measurable product outcomes.",
  },
  {
    key: "keywords",
    label: "Include important JD keywords naturally.",
  },
];

export const previewExperienceItems = [
  {
    role: "Senior Product Manager",
    company: "TechNova Solutions, London, UK",
    date: "Jan 2021 – Present",
    bullets: [
      "Led the development of a SaaS analytics platform used by 20K+ customers.",
      "Improved activation rate by 24% through user research and A/B testing.",
      "Aligned engineering, design, and marketing around measurable product goals.",
    ],
  },
  {
    role: "Product Manager",
    company: "DataSpark Ltd., London, UK",
    date: "Jun 2018 – Dec 2020",
    bullets: [
      "Managed roadmap priorities based on user feedback and business value.",
      "Improved retention by 18% through data-led product iterations.",
    ],
  },
];
