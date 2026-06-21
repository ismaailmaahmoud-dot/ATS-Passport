export type BuildStepKey = "profile" | "summary" | "experience" | "export";

export type IconName =
  | "arrowLeft"
  | "arrowBack"
  | "briefcase"
  | "check"
  | "document"
  | "download"
  | "expand"
  | "eye"
  | "fileText"
  | "globe"
  | "lightbulb"
  | "linkedin"
  | "mail"
  | "phone"
  | "pin"
  | "question"
  | "refresh"
  | "save"
  | "settings"
  | "sliders"
  | "spark"
  | "sparkles"
  | "target"
  | "user"
  | "wand";

export type FormState = {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  website: string;
  headline: string;
};

export type StepItem = {
  key: BuildStepKey;
  label: string;
};
