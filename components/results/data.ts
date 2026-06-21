import type { ScoreItem, TabKey } from "./types";
import type {
  MissingKeywordItem,
  MissingSkillItem,
  RecommendationItem,
} from "./types";
export const detailedMissingSkills: MissingSkillItem[] = [
  {
    skill: "Testing Library",
    category: "Frontend Testing",
    priority: "High",
    whereToAdd: "Skills section + one experience bullet",
    advice:
      "Mention it only if you used it to test components, forms, user flows, or UI states.",
    evidenceHint:
      "Example proof: tested auth forms, validation states, upload flows, or dashboard components.",
    action: "Add a testing-focused bullet",
  },
  {
    skill: "Performance Optimization",
    category: "Frontend Engineering",
    priority: "High",
    whereToAdd: "Experience section",
    advice:
      "Connect this skill to a measurable improvement such as faster page load, smaller bundle, or smoother UI.",
    evidenceHint:
      "Example proof: optimized images, reduced re-renders, improved loading states, or code-splitting.",
    action: "Quantify the performance result",
  },
  {
    skill: "Accessibility",
    category: "Product Quality",
    priority: "Medium",
    whereToAdd: "Projects or responsibilities",
    advice:
      "Add this if you handled keyboard navigation, semantic HTML, aria labels, contrast, or form accessibility.",
    evidenceHint:
      "Example proof: improved form labels, focus states, tab navigation, or screen-reader friendly UI.",
    action: "Add accessibility context",
  },
  {
    skill: "CI/CD",
    category: "Delivery Workflow",
    priority: "Medium",
    whereToAdd: "Skills or project workflow",
    advice:
      "Use this only if you worked with deployment pipelines, previews, automated checks, or release workflows.",
    evidenceHint:
      "Example proof: GitHub Actions, Vercel preview deployments, lint checks, or build validation.",
    action: "Mention delivery workflow",
  },
  {
    skill: "REST API Integration",
    category: "Frontend Integration",
    priority: "High",
    whereToAdd: "Experience section",
    advice:
      "Show how you consumed APIs, handled loading/error states, and mapped backend data into UI screens.",
    evidenceHint:
      "Example proof: auth APIs, profile APIs, product APIs, dashboard metrics, or file upload APIs.",
    action: "Add API integration bullet",
  },
  {
    skill: "Component Documentation",
    category: "Team Collaboration",
    priority: "Low",
    whereToAdd: "Projects or achievements",
    advice:
      "Add this if you documented reusable components, design rules, props, states, or usage examples.",
    evidenceHint:
      "Example proof: shared UI library notes, Storybook, README, or internal frontend guidelines.",
    action: "Add documentation proof",
  },
];

export const detailedMissingKeywords: MissingKeywordItem[] = [
  {
    keyword: "unit testing",
    found: 0,
    expected: 2,
    priority: "Critical",
    placement: "Experience bullet",
    suggestion:
      "Add one honest bullet showing how you tested components, forms, or user flows.",
  },
  {
    keyword: "React Testing Library",
    found: 0,
    expected: 1,
    priority: "Critical",
    placement: "Skills section",
    suggestion:
      "Add it only if you used it directly; otherwise use a broader testing keyword.",
  },
  {
    keyword: "performance optimization",
    found: 1,
    expected: 3,
    priority: "Important",
    placement: "Experience bullet",
    suggestion:
      "Tie it to measurable impact such as faster load time, improved responsiveness, or reduced bundle size.",
  },
  {
    keyword: "accessibility",
    found: 0,
    expected: 2,
    priority: "Important",
    placement: "Project details",
    suggestion:
      "Mention accessible forms, semantic HTML, keyboard navigation, or aria-friendly UI if true.",
  },
  {
    keyword: "REST APIs",
    found: 1,
    expected: 2,
    priority: "Important",
    placement: "Experience bullet",
    suggestion:
      "Show how you integrated APIs and handled loading, empty, and error states in the UI.",
  },
  {
    keyword: "CI/CD",
    found: 0,
    expected: 1,
    priority: "Optional",
    placement: "Skills section",
    suggestion:
      "Add it if you worked with build checks, preview deployments, or release pipelines.",
  },
];

export const detailedRecommendations: RecommendationItem[] = [
  {
    title: "Rewrite your professional summary",
    impact: "High impact",
    area: "Summary",
    description:
      "Your summary is readable, but it should mirror the target role more directly and mention frontend impact, React, TypeScript, and measurable delivery.",
    rewritePreview:
      "Frontend Developer specialized in React, TypeScript, and responsive SaaS interfaces, with experience building clean user flows, reusable components, and production-ready UI systems.",
    actionLabel: "Rewrite summary",
    nextStep:
      "Open Improve CV and generate a stronger summary aligned with the JD.",
  },
  {
    title: "Add missing job keywords naturally",
    impact: "High impact",
    area: "Keywords",
    description:
      "Several important JD terms are missing or underused. Add them inside real experience bullets instead of keyword stuffing.",
    rewritePreview:
      "Integrated REST APIs with clear loading, empty, and error states while improving frontend performance across key user flows.",
    actionLabel: "Add keywords",
    nextStep: "Open keyword gaps and choose the safest keywords to add.",
  },
  {
    title: "Quantify your achievements",
    impact: "High impact",
    area: "Experience",
    description:
      "Your CV has responsibilities, but stronger numbers will make the match more convincing to both ATS and human reviewers.",
    rewritePreview:
      "Built reusable React components that reduced repeated UI implementation time by 30% across dashboard screens.",
    actionLabel: "Quantify bullets",
    nextStep:
      "Open Improve CV and convert responsibilities into measurable results.",
  },
  {
    title: "Add evidence for missing skills",
    impact: "Medium impact",
    area: "Skills",
    description:
      "Some missing skills should only be added if you can prove them with a project, task, tool, or result.",
    rewritePreview:
      "Improved form accessibility by adding semantic labels, focus states, and keyboard-friendly interactions.",
    actionLabel: "Validate skills",
    nextStep:
      "Use the truth guard before adding skills you are not fully confident about.",
  },
];
export const resultTabs: Array<{
  key: TabKey;
  label: string;
  badge?: string;
}> = [
  { key: "overview", label: "Overview" },
  { key: "matchDetails", label: "Match Details" },
  { key: "missingSkills", label: "Missing Skills", badge: "8" },
  { key: "missingKeywords", label: "Missing Keywords", badge: "23" },
  { key: "recommendations", label: "Recommendations" },
  { key: "improvedCv", label: "Improved CV" },
  { key: "history", label: "History" },
];

export const scoreItems: ScoreItem[] = [
  {
    key: "skills",
    title: "Skills Match",
    score: 82,
    status: "Strong",
    description: "You have most of the required skills for this role.",
    tone: "rose",
  },
  {
    key: "experience",
    title: "Experience Match",
    score: 88,
    status: "Strong",
    description: "Your experience aligns well with the job requirements.",
    tone: "emerald",
  },
  {
    key: "keywords",
    title: "Keyword Match",
    score: 78,
    status: "Good",
    description: "Some important JD keywords are still missing.",
    tone: "amber",
  },
  {
    key: "ats",
    title: "ATS Score",
    score: 92,
    status: "Excellent",
    description: "Your CV is readable and well structured for ATS systems.",
    tone: "emerald",
  },
];

export const strengths = [
  "React and Next.js expertise",
  "TypeScript and modern JavaScript",
  "Clean and well-structured CV",
  "Relevant frontend projects",
  "Good section organization",
];

export const gaps = [
  "Missing some key skills: SQL, A/B Testing, User Research",
  "Add more measurable achievements",
  "Include stronger job-description keywords",
  "Improve the summary to show business impact",
  "Add collaboration and stakeholder examples",
];

export const missingSkills = [
  "SQL",
  "A/B Testing",
  "User Research",
  "Data Visualization",
  "OKRs",
  "Performance Optimization",
  "Unit Testing",
  "Stakeholder Management",
];

export const missingKeywords = [
  "SQL",
  "A/B Testing",
  "User Research",
  "OKRs",
  "Data Visualization",
  "Dashboard",
  "KPI Tracking",
  "Authentication",
  "Roadmapping",
  "Product metrics",
];

export const recommendations = [
  {
    title: "Rewrite your professional summary",
    description:
      "Make the first 3 lines closer to the target role and include your strongest matching skills.",
    impact: "High impact",
  },
  {
    title: "Add missing job keywords naturally",
    description:
      "Add terms like SQL, A/B Testing, OKRs, and user research where they match your real experience.",
    impact: "High impact",
  },
  {
    title: "Quantify achievements",
    description:
      "Replace generic bullets with measurable results such as improved conversion, reduced time, or increased adoption.",
    impact: "High impact",
  },
  {
    title: "Improve ATS readability",
    description:
      "Keep simple headings, standard sections, and clear bullet formatting.",
    impact: "Medium impact",
  },
];

export const historyItems = [
  {
    role: "Frontend Developer",
    company: "Acme Inc.",
    score: "85%",
    date: "May 20, 2024",
  },
  {
    role: "Product Manager",
    company: "TechNova Solutions",
    score: "78%",
    date: "May 18, 2024",
  },
  {
    role: "Data Analyst",
    company: "BrightData",
    score: "71%",
    date: "May 15, 2024",
  },
];
