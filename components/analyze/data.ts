import type { SampleJob } from "./types";

export const sampleJobs: SampleJob[] = [
  {
    role: "Frontend Developer",
    text: `We are looking for a Frontend Developer to join our product team and help build modern, scalable, and user-friendly web applications. The ideal candidate should have strong experience with React, Next.js, TypeScript, Tailwind CSS, and REST APIs.`,
  },
  {
    role: "Backend Developer",
    text: `We are looking for a Backend Developer to design, build, and maintain reliable server-side applications. The ideal candidate should have experience with REST APIs, databases, authentication, performance optimization, and clean backend architecture.`,
  },
  {
    role: "Full Stack Developer",
    text: `We are looking for a Full Stack Developer who can work across frontend and backend systems. The ideal candidate should have experience with React, Node.js, databases, APIs, authentication, and deploying production-ready applications.`,
  },
  {
    role: "UI/UX Designer",
    text: `We are looking for a UI/UX Designer to create clean, user-friendly digital experiences. The ideal candidate should have experience with user research, wireframes, prototypes, design systems, usability testing, and modern product design tools.`,
  },
  {
    role: "Product Manager",
    text: `We are looking for a Product Manager to drive product strategy and execution. The ideal candidate should have experience with roadmaps, user research, product metrics, stakeholder management, prioritization, and cross-functional collaboration.`,
  },
  {
    role: "Data Analyst",
    text: `We are looking for a Data Analyst to transform data into clear insights and business recommendations. The ideal candidate should have experience with SQL, dashboards, data visualization, reporting, analysis, and communicating findings clearly.`,
  },
];

export const analyzeSteps = [
  {
    number: 1,
    titleKey: "analyze.steps.upload.title",
    defaultTitle: "Upload CV",
  },
  {
    number: 2,
    titleKey: "analyze.steps.jd.title",
    defaultTitle: "Job Description",
  },
  {
    number: 3,
    titleKey: "analyze.steps.analysis.title",
    defaultTitle: "Analysis",
  },
] as const;
