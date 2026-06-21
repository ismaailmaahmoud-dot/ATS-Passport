import type { ComparisonRow, FaqItem, Plan, TextItem } from "./types";

export const flowItems: TextItem[] = [
  {
    key: "pricing.flow.cv",
    defaultValue: "Upload CV",
  },
  {
    key: "pricing.flow.jd",
    defaultValue: "Compare JD",
  },
  {
    key: "pricing.flow.improve",
    defaultValue: "Improve CV",
  },
];

export const plans: Plan[] = [
  {
    key: "free",
    label: {
      key: "pricing.plans.free.label",
      defaultValue: "Start",
    },
    name: {
      key: "pricing.plans.free.name",
      defaultValue: "Free Scan",
    },
    description: {
      key: "pricing.plans.free.description",
      defaultValue:
        "Test your CV against a job description and understand the basic fit.",
    },
    bestFor: {
      key: "pricing.plans.free.bestFor",
      defaultValue: "Trying the product before upgrading.",
    },
    price: "$0",
    period: {
      key: "pricing.plans.free.period",
      defaultValue: "forever",
    },
    cta: {
      key: "pricing.plans.free.cta",
      defaultValue: "Start free",
    },
    href: "/analyze",
    features: [
      {
        key: "pricing.plans.free.features.analyses",
        defaultValue: "3 CV analyses monthly",
      },
      {
        key: "pricing.plans.free.features.score",
        defaultValue: "Basic match score",
      },
      {
        key: "pricing.plans.free.features.skills",
        defaultValue: "Missing skills preview",
      },
      {
        key: "pricing.plans.free.features.keywords",
        defaultValue: "Keyword gaps preview",
      },
      {
        key: "pricing.plans.free.features.notes",
        defaultValue: "Basic improvement notes",
      },
    ],
  },
  {
    key: "pro",
    label: {
      key: "pricing.plans.pro.label",
      defaultValue: "Most useful",
    },
    name: {
      key: "pricing.plans.pro.name",
      defaultValue: "Targeted",
    },
    description: {
      key: "pricing.plans.pro.description",
      defaultValue:
        "A deeper CV/JD analysis for active job seekers targeting multiple roles.",
    },
    bestFor: {
      key: "pricing.plans.pro.bestFor",
      defaultValue: "Improving your CV before every important application.",
    },
    price: "$9.98",
    period: {
      key: "pricing.plans.pro.period",
      defaultValue: "per month",
    },
    billing: {
      key: "pricing.plans.pro.billing",
      defaultValue: "Billed every 3 months",
    },
    cta: {
      key: "pricing.plans.pro.cta",
      defaultValue: "Choose Targeted",
    },
    href: "/register",
    highlighted: true,
    features: [
      {
        key: "pricing.plans.pro.features.analyses",
        defaultValue: "Unlimited CV analyses",
      },
      {
        key: "pricing.plans.pro.features.score",
        defaultValue: "Detailed match score",
      },
      {
        key: "pricing.plans.pro.features.skills",
        defaultValue: "Full missing skills report",
      },
      {
        key: "pricing.plans.pro.features.keywords",
        defaultValue: "Full keyword gap report",
      },
      {
        key: "pricing.plans.pro.features.ats",
        defaultValue: "ATS readability checks",
      },
      {
        key: "pricing.plans.pro.features.improve",
        defaultValue: "AI CV improvement suggestions",
      },
      {
        key: "pricing.plans.pro.features.preview",
        defaultValue: "Before / after score preview",
      },
    ],
  },
  {
    key: "career",
    label: {
      key: "pricing.plans.career.label",
      defaultValue: "Complete",
    },
    name: {
      key: "pricing.plans.career.name",
      defaultValue: "Career Pack",
    },
    description: {
      key: "pricing.plans.career.description",
      defaultValue:
        "A complete workflow for building stronger CV versions for different roles.",
    },
    bestFor: {
      key: "pricing.plans.career.bestFor",
      defaultValue: "Building and improving multiple CV versions.",
    },
    price: "$14.95",
    period: {
      key: "pricing.plans.career.period",
      defaultValue: "per month",
    },
    billing: {
      key: "pricing.plans.career.billing",
      defaultValue: "Billed monthly",
    },
    cta: {
      key: "pricing.plans.career.cta",
      defaultValue: "Select Career Pack",
    },
    href: "/register",
    features: [
      {
        key: "pricing.plans.career.features.analyses",
        defaultValue: "Unlimited CV analyses",
      },
      {
        key: "pricing.plans.career.features.score",
        defaultValue: "Detailed match score",
      },
      {
        key: "pricing.plans.career.features.improve",
        defaultValue: "AI CV improvement suggestions",
      },
      {
        key: "pricing.plans.career.features.build",
        defaultValue: "Build CV from scratch",
      },
      {
        key: "pricing.plans.career.features.versions",
        defaultValue: "Multiple target job versions",
      },
      {
        key: "pricing.plans.career.features.checklist",
        defaultValue: "Application checklist",
      },
      {
        key: "pricing.plans.career.features.workflow",
        defaultValue: "Priority improvement workflow",
      },
    ],
  },
];

export const comparisonRows: ComparisonRow[] = [
  {
    key: "analysis",
    feature: {
      key: "pricing.compare.rows.analysis",
      defaultValue: "CV + JD analysis",
    },
    values: {
      free: {
        key: "pricing.compare.values.analysis.free",
        defaultValue: "Basic",
      },
      pro: {
        key: "pricing.compare.values.analysis.pro",
        defaultValue: "Unlimited",
      },
      career: {
        key: "pricing.compare.values.analysis.career",
        defaultValue: "Unlimited",
      },
    },
  },
  {
    key: "score",
    feature: {
      key: "pricing.compare.rows.score",
      defaultValue: "Match score",
    },
    values: {
      free: {
        key: "pricing.compare.values.score.free",
        defaultValue: "Simple",
      },
      pro: {
        key: "pricing.compare.values.score.pro",
        defaultValue: "Detailed",
      },
      career: {
        key: "pricing.compare.values.score.career",
        defaultValue: "Detailed",
      },
    },
  },
  {
    key: "skills",
    feature: {
      key: "pricing.compare.rows.skills",
      defaultValue: "Missing skills",
    },
    values: {
      free: {
        key: "pricing.compare.values.skills.free",
        defaultValue: "Preview",
      },
      pro: {
        key: "pricing.compare.values.skills.pro",
        defaultValue: "Full report",
      },
      career: {
        key: "pricing.compare.values.skills.career",
        defaultValue: "Full report",
      },
    },
  },
  {
    key: "keywords",
    feature: {
      key: "pricing.compare.rows.keywords",
      defaultValue: "Keyword gaps",
    },
    values: {
      free: {
        key: "pricing.compare.values.keywords.free",
        defaultValue: "Preview",
      },
      pro: {
        key: "pricing.compare.values.keywords.pro",
        defaultValue: "Full report",
      },
      career: {
        key: "pricing.compare.values.keywords.career",
        defaultValue: "Full report",
      },
    },
  },
  {
    key: "ats",
    feature: {
      key: "pricing.compare.rows.ats",
      defaultValue: "ATS readability",
    },
    values: {
      free: {
        key: "pricing.compare.values.ats.free",
        defaultValue: "Limited",
      },
      pro: {
        key: "pricing.compare.values.ats.pro",
        defaultValue: "Included",
      },
      career: {
        key: "pricing.compare.values.ats.career",
        defaultValue: "Included",
      },
    },
  },
  {
    key: "improve",
    feature: {
      key: "pricing.compare.rows.improve",
      defaultValue: "Improve existing CV",
    },
    values: {
      free: {
        key: "pricing.compare.values.improve.free",
        defaultValue: "Limited",
      },
      pro: {
        key: "pricing.compare.values.improve.pro",
        defaultValue: "Included",
      },
      career: {
        key: "pricing.compare.values.improve.career",
        defaultValue: "Included",
      },
    },
  },
  {
    key: "build",
    feature: {
      key: "pricing.compare.rows.build",
      defaultValue: "Build CV from scratch",
    },
    values: {
      free: {
        key: "pricing.compare.values.build.free",
        defaultValue: "No",
      },
      pro: {
        key: "pricing.compare.values.build.pro",
        defaultValue: "Limited",
      },
      career: {
        key: "pricing.compare.values.build.career",
        defaultValue: "Included",
      },
    },
  },
];

export const productSignals: TextItem[] = [
  {
    key: "pricing.signals.score",
    defaultValue: "Match Score",
  },
  {
    key: "pricing.signals.skills",
    defaultValue: "Missing Skills",
  },
  {
    key: "pricing.signals.keywords",
    defaultValue: "Keyword Gaps",
  },
  {
    key: "pricing.signals.ats",
    defaultValue: "ATS Check",
  },
  {
    key: "pricing.signals.cv",
    defaultValue: "Better CV",
  },
];

export const faqs: FaqItem[] = [
  {
    question: {
      key: "pricing.faq.free.question",
      defaultValue: "Can I start without paying?",
    },
    answer: {
      key: "pricing.faq.free.answer",
      defaultValue:
        "Yes. You can run a free scan first and upgrade only when you need deeper analysis.",
    },
  },
  {
    question: {
      key: "pricing.faq.jd.question",
      defaultValue: "Do I need a job description?",
    },
    answer: {
      key: "pricing.faq.jd.answer",
      defaultValue:
        "Yes. The platform compares your CV against a specific job description to give useful results.",
    },
  },
  {
    question: {
      key: "pricing.faq.pro.question",
      defaultValue: "What is the difference between Free and Targeted?",
    },
    answer: {
      key: "pricing.faq.pro.answer",
      defaultValue:
        "Free gives a basic preview. Targeted unlocks full missing skills, keyword gaps, ATS checks, and CV improvement suggestions.",
    },
  },
  {
    question: {
      key: "pricing.faq.ats.question",
      defaultValue: "Is this a recruiter ATS?",
    },
    answer: {
      key: "pricing.faq.ats.answer",
      defaultValue:
        "No. ATS Platform is built for job seekers who want to improve their CV before applying.",
    },
  },
];
