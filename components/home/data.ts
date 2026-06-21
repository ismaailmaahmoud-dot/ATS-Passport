import type {
  AnalysisMetric,
  ComparisonRow,
  FaqItem,
  FooterGroup,
  HomeCardItem,
  NavItem,
  PricingCard,
  ScoreBarItem,
  SkillChip,
  StepItem,
  TrustNote,
} from "./types";

export const navItems: NavItem[] = [
  { key: "home.nav.features", defaultValue: "Features", href: "#features" },
  {
    key: "home.nav.howItWorks",
    defaultValue: "How it works",
    href: "#how-it-works",
  },
  { key: "home.nav.analysis", defaultValue: "Analysis", href: "#analysis" },
  {
    key: "home.nav.improveCv",
    defaultValue: "Improve CV",
    href: "#improve-cv",
  },
  { key: "home.nav.pricing", defaultValue: "Pricing", href: "#pricing" },
  { key: "home.nav.faq", defaultValue: "FAQ", href: "#faq" },
];

export const trustNotes: TrustNote[] = [
  { key: "home.trust.secureUpload", defaultValue: "Secure upload" },
  { key: "home.trust.noCard", defaultValue: "No credit card required" },
  { key: "home.trust.jobSeekers", defaultValue: "Built for job seekers" },
];

export const heroBars: ScoreBarItem[] = [
  { key: "home.hero.preview.skills", defaultValue: "Skills", value: 85 },
  {
    key: "home.hero.preview.experience",
    defaultValue: "Experience",
    value: 78,
  },
  { key: "home.hero.preview.keywords", defaultValue: "Keywords", value: 72 },
];

export const missingSkills: SkillChip[] = [
  { key: "home.skills.sql", defaultValue: "SQL" },
  { key: "home.skills.testing", defaultValue: "Testing" },
  { key: "home.skills.accessibility", defaultValue: "Accessibility" },
  { key: "home.skills.cicd", defaultValue: "CI/CD" },
  { key: "home.skills.performance", defaultValue: "Performance" },
];

export const problemCards: HomeCardItem[] = [
  {
    title: {
      key: "home.problem.keywords.title",
      defaultValue: "Missing required keywords",
    },
    description: {
      key: "home.problem.keywords.description",
      defaultValue:
        "Many CVs miss the exact skills and phrases mentioned in the job description.",
    },
    icon: "search",
  },
  {
    title: {
      key: "home.problem.impact.title",
      defaultValue: "Weak achievement impact",
    },
    description: {
      key: "home.problem.impact.description",
      defaultValue:
        "Generic bullet points make your experience look less relevant than it really is.",
    },
    icon: "chart",
  },
  {
    title: {
      key: "home.problem.fit.title",
      defaultValue: "Unclear job fit",
    },
    description: {
      key: "home.problem.fit.description",
      defaultValue:
        "Your CV may contain strong experience, but not framed for the specific role.",
    },
    icon: "target",
  },
];

export const steps: StepItem[] = [
  {
    title: { key: "home.steps.upload.title", defaultValue: "Upload your CV" },
    description: {
      key: "home.steps.upload.description",
      defaultValue: "Add your PDF or DOCX resume securely.",
    },
    icon: "upload",
  },
  {
    title: {
      key: "home.steps.jd.title",
      defaultValue: "Paste the job description",
    },
    description: {
      key: "home.steps.jd.description",
      defaultValue: "Use a real job offer or choose a sample role.",
    },
    icon: "doc",
  },
  {
    title: {
      key: "home.steps.compare.title",
      defaultValue: "AI compares both",
    },
    description: {
      key: "home.steps.compare.description",
      defaultValue: "We check skills, keywords, experience, and ATS signals.",
    },
    icon: "spark",
  },
  {
    title: { key: "home.steps.report.title", defaultValue: "Get your report" },
    description: {
      key: "home.steps.report.description",
      defaultValue: "See your match score, strengths, gaps, and next actions.",
    },
    icon: "report",
  },
];

export const analysisItems: AnalysisMetric[] = [
  {
    label: {
      key: "home.analysis.metric.overall",
      defaultValue: "Overall match",
    },
    value: "82%",
    status: { key: "home.analysis.status.great", defaultValue: "Great match" },
  },
  {
    label: {
      key: "home.analysis.metric.hardSkills",
      defaultValue: "Hard skills found",
    },
    value: "11 / 14",
    status: { key: "home.analysis.status.missing3", defaultValue: "3 missing" },
  },
  {
    label: {
      key: "home.analysis.metric.titleAlignment",
      defaultValue: "Job title alignment",
    },
    value: "High",
    status: { key: "home.analysis.status.relevant", defaultValue: "Relevant" },
  },
  {
    label: {
      key: "home.analysis.metric.ats",
      defaultValue: "ATS readability",
    },
    value: "Good",
    status: {
      key: "home.analysis.status.minorEdits",
      defaultValue: "Needs minor edits",
    },
  },
];

export const comparisonRows: ComparisonRow[] = [
  {
    required: {
      key: "home.compare.row1.required",
      defaultValue: "React, TypeScript, REST APIs",
    },
    found: {
      key: "home.compare.row1.found",
      defaultValue: "React, TypeScript, REST APIs",
    },
    status: "matched",
  },
  {
    required: {
      key: "home.compare.row2.required",
      defaultValue: "SQL and database basics",
    },
    found: {
      key: "home.compare.row2.found",
      defaultValue: "Not clearly mentioned",
    },
    status: "missing",
  },
  {
    required: {
      key: "home.compare.row3.required",
      defaultValue: "Testing experience",
    },
    found: {
      key: "home.compare.row3.found",
      defaultValue: "Frontend debugging only",
    },
    status: "weak",
  },
  {
    required: {
      key: "home.compare.row4.required",
      defaultValue: "Accessibility standards",
    },
    found: {
      key: "home.compare.row4.found",
      defaultValue: "Not included",
    },
    status: "missing",
  },
];

export const features: HomeCardItem[] = [
  {
    title: { key: "home.features.score.title", defaultValue: "AI Match Score" },
    description: {
      key: "home.features.score.description",
      defaultValue:
        "A clear percentage that explains how close your CV is to the target job.",
    },
    icon: "score",
  },
  {
    title: {
      key: "home.features.keywords.title",
      defaultValue: "Missing Keywords",
    },
    description: {
      key: "home.features.keywords.description",
      defaultValue:
        "Find the exact keywords and skills your CV should include naturally.",
    },
    icon: "keyword",
  },
  {
    title: {
      key: "home.features.strengths.title",
      defaultValue: "Strengths Detection",
    },
    description: {
      key: "home.features.strengths.description",
      defaultValue:
        "See what your CV already does well so you know what to keep.",
    },
    icon: "shield",
  },
  {
    title: { key: "home.features.gap.title", defaultValue: "Skills Gap" },
    description: {
      key: "home.features.gap.description",
      defaultValue:
        "Separate technical skills, soft skills, tools, and role requirements.",
    },
    icon: "gap",
  },
  {
    title: { key: "home.features.ats.title", defaultValue: "ATS Checks" },
    description: {
      key: "home.features.ats.description",
      defaultValue:
        "Detect formatting, section, and readability issues before applying.",
    },
    icon: "check",
  },
  {
    title: {
      key: "home.features.actions.title",
      defaultValue: "Improvement Actions",
    },
    description: {
      key: "home.features.actions.description",
      defaultValue:
        "Get practical steps to improve your CV instead of vague advice.",
    },
    icon: "action",
  },
];

export const improvementItems: TrustNote[] = [
  {
    key: "home.improve.item.rewrite",
    defaultValue: "Rewrite weak bullet points with stronger action verbs.",
  },
  {
    key: "home.improve.item.keywords",
    defaultValue: "Add missing keywords naturally inside real experience.",
  },
  {
    key: "home.improve.item.metrics",
    defaultValue: "Convert responsibilities into measurable achievements.",
  },
  {
    key: "home.improve.item.ats",
    defaultValue: "Keep the structure clean and ATS-friendly.",
  },
];

export const privacyItems: HomeCardItem[] = [
  {
    title: { key: "home.privacy.secure.title", defaultValue: "Secure upload" },
    description: {
      key: "home.privacy.secure.description",
      defaultValue: "Files are handled carefully and privately.",
    },
    icon: "lock",
  },
  {
    title: { key: "home.privacy.control.title", defaultValue: "User control" },
    description: {
      key: "home.privacy.control.description",
      defaultValue: "Users decide when to upload and analyze.",
    },
    icon: "check",
  },
  {
    title: {
      key: "home.privacy.noRecruiter.title",
      defaultValue: "No recruiter access",
    },
    description: {
      key: "home.privacy.noRecruiter.description",
      defaultValue: "The experience is built for candidates.",
    },
    icon: "shield",
  },
];

export const pricingCards: PricingCard[] = [
  {
    name: { key: "home.pricing.free.name", defaultValue: "Free Analysis" },
    price: "$0",
    description: {
      key: "home.pricing.free.description",
      defaultValue: "Start with a basic CV and job description match.",
    },
    items: [
      { key: "home.pricing.free.item.score", defaultValue: "Match score" },
      {
        key: "home.pricing.free.item.keywords",
        defaultValue: "Top missing keywords",
      },
      {
        key: "home.pricing.free.item.recommendations",
        defaultValue: "Basic recommendations",
      },
    ],
  },
  {
    name: { key: "home.pricing.pro.name", defaultValue: "CV Improvement" },
    price: "Pro",
    description: {
      key: "home.pricing.pro.description",
      defaultValue: "Improve your existing CV based on the target job.",
    },
    items: [
      {
        key: "home.pricing.pro.item.rewrites",
        defaultValue: "Bullet rewrites",
      },
      {
        key: "home.pricing.pro.item.keywordSuggestions",
        defaultValue: "Keyword suggestions",
      },
      {
        key: "home.pricing.pro.item.beforeAfter",
        defaultValue: "Before / after score",
      },
    ],
    highlighted: true,
  },
  {
    name: { key: "home.pricing.pack.name", defaultValue: "Career Pack" },
    price: "Custom",
    description: {
      key: "home.pricing.pack.description",
      defaultValue: "Create a professional CV from scratch for a job offer.",
    },
    items: [
      {
        key: "home.pricing.pack.item.structure",
        defaultValue: "Role-based structure",
      },
      {
        key: "home.pricing.pack.item.layout",
        defaultValue: "ATS-friendly layout",
      },
      {
        key: "home.pricing.pack.item.content",
        defaultValue: "Professional content",
      },
    ],
  },
];

export const faqs: FaqItem[] = [
  {
    question: {
      key: "home.faq.recruiters.question",
      defaultValue: "Is ATS Platform for recruiters?",
    },
    answer: {
      key: "home.faq.recruiters.answer",
      defaultValue:
        "No. ATS Platform is built for job seekers who want to improve their CV before applying.",
    },
  },
  {
    question: {
      key: "home.faq.jd.question",
      defaultValue: "Do I need a job description?",
    },
    answer: {
      key: "home.faq.jd.answer",
      defaultValue:
        "Yes. The best analysis comes from comparing your CV against a real job description.",
    },
  },
  {
    question: {
      key: "home.faq.sample.question",
      defaultValue: "Can I use a sample job description?",
    },
    answer: {
      key: "home.faq.sample.answer",
      defaultValue:
        "Yes. You can start with a sample role to understand how the report works.",
    },
  },
  {
    question: {
      key: "home.faq.improve.question",
      defaultValue: "Will the platform improve my CV?",
    },
    answer: {
      key: "home.faq.improve.answer",
      defaultValue:
        "The first phase gives analysis and recommendations. The next phase helps rewrite and improve your CV.",
    },
  },
];

export const footerGroups: FooterGroup[] = [
  {
    title: { key: "home.footer.product", defaultValue: "Product" },
    links: [
      {
        key: "home.footer.features",
        defaultValue: "Features",
        href: "#features",
      },
      {
        key: "home.footer.howItWorks",
        defaultValue: "How it works",
        href: "#how-it-works",
      },
      {
        key: "home.footer.sample",
        defaultValue: "Sample report",
        href: "/results",
      },
    ],
  },
  {
    title: { key: "home.footer.resources", defaultValue: "Resources" },
    links: [
      { key: "home.footer.cvTips", defaultValue: "CV tips", href: "#features" },
      { key: "home.footer.faq", defaultValue: "FAQ", href: "#faq" },
      { key: "home.footer.pricing", defaultValue: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: { key: "home.footer.company", defaultValue: "Company" },
    links: [
      { key: "home.footer.about", defaultValue: "About", href: "#" },
      { key: "home.footer.privacy", defaultValue: "Privacy", href: "#" },
      { key: "home.footer.terms", defaultValue: "Terms", href: "#" },
    ],
  },
];
