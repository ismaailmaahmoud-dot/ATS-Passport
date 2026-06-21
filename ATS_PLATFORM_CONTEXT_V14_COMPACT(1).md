# ATS Platform Context V14 — Compact Working Context

> استخدم هذا الملف كـ context مختصر في أي شات جديد.  
> هذه هي النسخة العملية الحالية بعد تحديث `/build-cv` ليعمل كسيناريو Wizard بـ Next/Back مع Live CV Preview ثابت، بجانب تحديثات `/home` و`SiteFooter` و`HomeIcons` و`/analyze` و`/results` و`/pricing` و`SiteHeader` وتقليل تقسيم الملفات إلى Section-based structure.


---

## 0) Latest Overrides — May 2026

This section overrides older notes in sections 7, 8, and 13 where conflicts exist.

### Latest `/home` structure, theme system, and section order

Route:

```txt
app/(site)/page.tsx
```

Current home folder direction:

```txt
components/home/
  HomePage.tsx
  HomeHero.tsx
  HomeSections.tsx
  HomeIcons.tsx
  data.ts
  types.ts
  css/
    HomePage.module.css
  sections/
    SectionHeader.tsx
    FeatureStrip.tsx
    ProblemSection.tsx
    AnalysisSection.tsx
    ComparisonSection.tsx
    ImproveSection.tsx
    FeaturesGrid.tsx
    PrivacySection.tsx
    PricingPreview.tsx
    FaqSection.tsx
    FinalCta.tsx
```

Home page composition:

```tsx
<HomeHero />
<HomeSections />
```

Do **not** render these inside `HomePage.tsx`:

```txt
HomeHeader
HomeFooter
```

Reason:

```txt
SiteHeader and SiteFooter already come from the site layout.
Adding home-local header/footer creates duplicate header/footer UI.
```

Current recommended `HomeSections` order:

```txt
FeatureStrip
ProblemSection
AnalysisSection
ComparisonSection
ImproveSection
FeaturesGrid
PrivacySection
PricingPreview
FaqSection
FinalCta
```

Removed / deprecated from HomeSections:

```txt
WorkflowSection
SampleReportSection
```

Reason:

```txt
FeatureStrip is now the visual "How it works" horizontal workflow.
WorkflowSection became duplicated.
SampleReportSection is optional because the hero already has "View sample report" and FinalCta already covers the main CTA.
```

### Latest home theme system

Home now uses page-level CSS variables in:

```txt
components/home/css/HomePage.module.css
```

`HomePage.tsx` must wrap content like:

```tsx
<main className={`${styles.homePage} min-h-screen overflow-hidden`}>
  <HomeHero />
  <HomeSections />
</main>
```

Required home variables:

```txt
--home-bg
--home-section-bg
--home-card
--home-card-soft
--home-text
--home-muted
--home-soft-muted
--home-border
--home-border-strong
--home-accent
--home-accent-strong
--home-accent-soft
--home-accent-card
--home-shadow
--home-shadow-strong
```

Theme selector should support common modes:

```css
:global(html.dark) .homePage,
:global(body.dark) .homePage,
:global(.dark) .homePage,
:global([data-theme="dark"]) .homePage {
  ...
}
```

Home section files should prefer:

```txt
bg-[var(--home-section-bg)]
bg-[var(--home-card)]
bg-[var(--home-card-soft)]
bg-[var(--home-accent-card)]
text-[var(--home-text)]
text-[var(--home-muted)]
text-[var(--home-soft-muted)]
border-[color:var(--home-border)]
shadow-[var(--home-shadow)]
shadow-[var(--home-shadow-strong)]
```

Avoid in home section files:

```txt
hardcoded bg-white + dark:bg...
hardcoded text-[#121827] + dark:text-white
hardcoded border-[#dde5ee] + dark:border-white/10
```

Reason:

```txt
The home page should switch light/dark through one variable system instead of chasing colors in every section.
```

Exceptions allowed:

```txt
status colors such as emerald success
fixed white text on coral CTA buttons
small rgba accent borders such as border-[rgba(255,95,114,0.28)]
```

### Latest FeatureStrip direction

`FeatureStrip` is no longer a generic feature-card strip.

It should be a clean "How it works" horizontal workflow similar to:

```txt
How it works
Simple steps to improve your CV

1 Upload CV & JD
→
2 AI Analysis
→
3 Get Results
→
4 Improve CV
→
5 Get Hired
```

Visual direction:

```txt
centered title
5 horizontal steps on desktop
icon circle + small number badge
dashed connector/arrow between steps
responsive stacked/grid on mobile
use clean HomeIcon names
```

Suggested data should live inside `FeatureStrip.tsx` unless reused elsewhere.

### Latest HomeIcons direction

`HomeIcons.tsx` should keep the same icon names to avoid breaking data/types, but paths should be clean and consistent.

Current icon names expected:

```txt
spark
check
upload
doc
pdf
search
chart
target
report
score
keyword
shield
gap
action
compare
lock
magic
arrowRight
```

Icon rules:

```txt
Use one BaseIcon.
strokeWidth around 1.9.
viewBox 0 0 24 24.
No oversized or visually broken paths.
Keep icons simple, line-based, and consistent.
```

### Latest SiteFooter direction

Current footer direction after latest cleanup:

```txt
Dark premium footer.
Compact and calm.
#050914 base.
Subtle radial coral glow.
Reduced groups; avoid fake pages that do not exist yet.
Always use defaultValue with t().
Newsletter can have local mock state only.
```

Prefer footer groups:

```txt
Product:
  Analyze CV
  Sample Results
  Improve CV
  Build CV

Platform:
  Features
  How it works
  Pricing
  FAQ

Legal:
  Privacy Policy
  Terms of Service
```

Avoid for now unless pages exist:

```txt
Blog
Careers
Help Center
Resume tips
Interview tips
Career guide
```

Footer positioning text:

```txt
Built for job seekers, not recruiters.
```

---


### Latest `/build-cv` wizard scenario and Live CV Preview direction

Route:

```txt
app/(site)/build-cv/page.tsx
```

Current folder structure stays section-based:

```txt
components/build-cv/
  BuildCvPage.tsx
  BuildCvHeader.tsx
  BuildCvSidebar.tsx
  BuildCvEditor.tsx
  BuildCvPreview.tsx
  BuildCvIcons.tsx
  data.ts
  types.ts
  css/
    BuildCvPage.module.css
```

Latest UX direction:

```txt
/build-cv is now a step-by-step CV Builder wizard, not a stacked long form.
The user should see one main editing step at a time and move using Next / Back.
The Live CV Preview stays visible on the right and updates immediately from form/summary state.
```

Current wizard steps:

```txt
1. Profile
2. Summary
3. Experience
4. Export
```

Important step rules:

```txt
- Use BuildStepKey = "profile" | "summary" | "experience" | "export".
- Keep only 4 steps.
- Remove any "Step 1 of 7" wording.
- Use "Step 1 of 4", "Step 2 of 4", etc.
- Stepper is visual progress; primary movement should be Next / Back.
- First step: Back disabled.
- Final step: primary button becomes Download CV.
```

`BuildCvPage.tsx` should handle only:

```txt
currentStep state
form state
summary state
summaryCount
updateField()
updateSummary()
main layout
```

Recommended state:

```tsx
const [currentStep, setCurrentStep] = useState<BuildStepKey>("profile");
const [form, setForm] = useState<FormState>({...});
const [summary, setSummary] = useState("...");
const summaryCount = useMemo(() => summary.length, [summary]);
```

`BuildCvEditor.tsx` direction:

```txt
Contains:
  BuildStepper
  PersonalInfoCard
  SummaryCard
  ExperienceCard
  ExportCard
  WizardActions
  TextInput
  SmallAction

Render only the active card:
  currentStep === "profile"    → PersonalInfoCard
  currentStep === "summary"    → SummaryCard
  currentStep === "experience" → ExperienceCard
  currentStep === "export"     → ExportCard
```

Wizard action labels:

```txt
Profile step    → Next: Summary
Summary step    → Next: Experience
Experience step → Next: Export
Export step     → Download CV
```

`BuildCvPreview.tsx` direction:

```txt
- Keep Live CV preview sticky in the right column.
- It receives form, summary, and currentStep.
- It updates instantly when user edits fields or summary.
- It should remain visible while user moves between steps.
- MatchScorePreview can change score by currentStep:
  profile: 72
  summary: 78
  experience: 84
  export: 88
```

Current recommended layout:

```txt
xl:grid-cols-[252px_minmax(0,1fr)_360px]
2xl:grid-cols-[265px_minmax(0,1fr)_390px]
```

Sidebar role:

```txt
BuildCvSidebar remains supporting context only:
  TargetJobCard
  MatchFocusCard
  NeedHelpCard

It should not become the main wizard navigation.
```

Current limitations:

```txt
UI-only
no real autosave
no real PDF generation
no backend
no validation yet
```


### ProductPageShell sizing update

Use `wide` for:

```txt
/analyze
/results
/improve-cv
/build-cv
```

Use `default` for:

```txt
/pricing
simple product pages
```

---

### Latest `SiteHeader` direction

Current header direction after latest polish:

```txt
Light mode: clean white header, not gray.
Dark mode: dark glass header.
No boxed/pill wrapper around the desktop nav.
Use simple inline nav items with a small coral underline for active item.
Right controls should feel smaller; AuthQuickControls can be wrapped with scale-[0.88].
Main CTA should be Start analysis and link to /analyze.
```

Current main nav items:

```txt
Home
Analysis
How It Works
Build CV
Pricing
```

Do **not** put this as a main nav item:

```txt
Improve CV
```

Reason:

```txt
Improve CV is a post-results action, not a primary top-level navigation item.
Users should reach it from /results CTAs or after analysis.
```

Active nav behavior:

```txt
/ active only when pathname === "/" and no hash.
/#how-it-works active only when pathname === "/" and hash === "#how-it-works".
/pricing active when pathname === "/pricing" or starts with /pricing/.
/analyze active when pathname === "/analyze" or starts with /analyze/.
/build-cv active when pathname === "/build-cv" or starts with /build-cv/.
```

Recommended header visual values:

```txt
header: h-[60px]
header bg light: bg-white/96
header border light: border-[#e7ecf3]
header bg dark: bg-[#050914]/92
brand logo: h-[31px] w-[31px]
nav gap: gap-7
nav text: text-[12.5px] font-black
active underline: h-[2px] bg-[#ff5f72]
AuthQuickControls wrapper: scale-[0.88] or scale-[0.82] if still visually large
CTA: /analyze, label Start analysis
```

Translation key to include if missing:

```json
{
  "home": {
    "header": {
      "actions": {
        "startAnalysis": "Start analysis"
      }
    }
  }
}
```

Arabic equivalent:

```json
{
  "home": {
    "header": {
      "actions": {
        "startAnalysis": "ابدأ التحليل"
      }
    }
  }
}
```

---

### Latest `/pricing` structure and visual direction

Route:

```txt
app/(site)/pricing/page.tsx
```

Current section-based structure:

```txt
components/pricing/
  PricingPage.tsx
  PricingHero.tsx
  PricingPlans.tsx
  PricingComparison.tsx
  PricingFaq.tsx
  data.ts
  types.ts
```

Route file:

```tsx
import { PricingPage } from "@/components/pricing/PricingPage";

export default function PricingRoutePage() {
  return <PricingPage />;
}
```

`PricingPage.tsx` should compose only:

```txt
PricingHero
PricingPlans
PricingComparison
PricingFaq
PricingFinalCta
```

`types.ts` contains:

```txt
PlanKey
TextItem
Plan
ComparisonRow
FaqItem
```

`data.ts` contains:

```txt
flowItems
plans
comparisonRows
productSignals
faqs
```

Current pricing visual direction:

```txt
Use default ProductPageShell.
Avoid gray-feeling background.
Light background should feel mostly white, with a very soft coral radial glow.
Use bg-[linear-gradient(180deg,#ffffff_0%,#ffffff_48%,#fbfdff_100%)].
Use a subtle top glow: rgba(255,95,114,0.095).
Dark mode can keep #070b16 / #091020 gradient.
```

Pricing hero direction:

```txt
Centered compact header.
ProductStatusPill for Pricing eyebrow.
Title around text-[34px] / sm:text-[42px].
Description around text-[15px].
Flow strip: Upload CV / Compare JD / Improve CV.
Flow strip should use white/90 in light mode, not gray.
Middle step can have very soft #fff7f8 highlight.
```

Pricing content direction:

```txt
3 pricing cards: Free Scan, Targeted, Career Pack.
Targeted is highlighted with coral border/side stripe.
Comparison table stays below cards.
FAQ below comparison.
Final CTA dark block stays compact.
Use ProductCard / ProductStatusPill / ProductSectionHeader where practical.
```

Do not:

```txt
Do not copy Jobscan visually.
Do not make pricing feel like a generic SaaS template.
Do not use heavy gray backgrounds against white cards.
```

---

### Latest `/analyze` structure

Route:

```txt
app/(site)/analyze/page.tsx
```

Current structure:

```txt
components/analyze/
  AnalyzePage.tsx
  AnalyzeHeader.tsx
  AnalyzeStepsBar.tsx
  CvUploadCard.tsx
  JobDescriptionCard.tsx
  AnalysisPreviewPanel.tsx
  AnalyzeStartCard.tsx
  AnalyzeTermsNote.tsx
  data.ts
  types.ts
  css/
    AnalyzePage.module.css
```

`AnalyzePage.tsx` should only handle:

```txt
state
timers
canStart
currentStep
handleSubmit
layout
```

`types.ts` contains:

```ts
export type UploadedCvFile = {
  name: string;
  size: number;
  type: string;
  uploadedAt: string;
};

export type AnalysisStatus = "idle" | "analyzing" | "done";

export type SampleJob = {
  role: string;
  text: string;
};
```

`data.ts` contains:

```txt
sampleJobs
analyzeSteps
```

Current `/analyze` flow must stay simple:

```txt
Upload CV
Paste Job Description
Start AI Analysis
```

Do not show advanced detected profile / JD extraction widgets on the input page.

Current `JobDescriptionCard` direction:

```txt
Left:
  Paste job description textarea
  Clear button when text exists
  Character count
  Enough details / Add more details state

Right:
  Use a sample job description dropdown
  Demo helper card
  Selected sample preview
  Use this sample button
```

Important `JobDescriptionCard` implementation rules:

```txt
- sampleJobs must live in components/analyze/data.ts.
- SampleJob type must live in components/analyze/types.ts.
- Parent card must NOT use overflow-hidden because the sample dropdown is absolute.
- Dropdown can use overflow-hidden and z-[80].
- Keep textarea compact around min-h-[176px].
- Use ProductCard / ProductButton / ProductIconBadge.
```

Keep removed from MVP:

```txt
Job URL
RoleDetailsCard
Detected profile widgets on input page
JD extraction heavy widgets
Required skills tags before analysis
Keyword signals before analysis
```

`AnalyzeStartCard.tsx` current direction:

```txt
Step 3
Ready to start your AI analysis?
Short explanation
Large coral Start AI Analysis button
Small action hint below
```

Disabled until:

```txt
CV uploaded
CV parsing complete
JD text length > 40
```

`AnalyzeTermsNote.tsx` current direction:

```txt
Small line below CTA:
By continuing, you agree to Terms of Service and Privacy Policy.
```

`CvUploadCard.tsx` status:

```txt
Still needs compact pass.
Next likely file to polish.
```

Target `CvUploadCard` changes:

```txt
- import UploadedCvFile from components/analyze/types
- reduce big rounded/shadow/padding
- reduce dropzone height
- use ProductCard/ProductButton/ProductIconBadge where practical
- keep preview modal but make it visually calmer
```

`AnalysisPreviewPanel.tsx` direction:

```txt
Before analysis:
  Analyses left
  Setup progress
  What you’ll get
  Tips for better results
  Need help

After analysis starts/finishes:
  Overall match score
  Strengths
  Missing skills
  Keyword analysis
  Actionable recommendations
```

---

### Latest `/results` structure

Route:

```txt
app/(site)/results/page.tsx
```

Current structure:

```txt
components/results/
  ResultsPage.tsx
  ResultsHeader.tsx
  ResultsTabs.tsx
  ResultsOverview.tsx
  ResultsTabContent.tsx
  data.ts
  types.ts
  css/
    ResultsPage.module.css

components/icons/ResultsIcons.tsx
```

`ResultsPage.tsx` should only handle:

```txt
activeTab state
main layout
```

Current tabs:

```txt
Overview
Match Details
Missing Skills 8
Missing Keywords 23
Recommendations
Improved CV
History
```

Type:

```ts
export type TabKey =
  | "overview"
  | "matchDetails"
  | "missingSkills"
  | "missingKeywords"
  | "recommendations"
  | "improvedCv"
  | "history";
```

Important TypeScript rule:

```ts
import type { ComponentType, SVGProps } from "react";

export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;
```

Do not use:

```ts
JSX.Element
```

because it can trigger:

```txt
Cannot find namespace JSX
```

`ResultsOverview.tsx` first view should include:

```txt
Overall Match Score
Short explanation
Role / Company / Date
Improve my CV CTA
View keyword gaps CTA
Score lift preview:
  Current score 85%
  After fixes 92%
  Potential lift +7%
Best next action card
Score mini cards
Strengths
Main gaps
Missing Skills
Recommendations
```

Important latest polish:

```txt
Keep ScoreLiftPreview under "You are a strong match for this role".
It fills the empty space and makes the first view more useful.
```

`ResultsTabContent.tsx` contains:

```txt
Match Details
Missing Skills
Missing Keywords
Recommendations
Improved CV
History
```

Charts:

```txt
Use SVG circular charts, not conic-gradient rings.
```

Current circular score sizing:

```txt
largeScore: 124px
smallScore: 56px
scoreContent strong: 24px
small score strong: 13px
```

Not integrated yet:

```txt
real CV data
real JD data
real AI analysis
download report
rescan
real user history
```

---

### Latest priorities

Recommended order:

```txt
1. Run npm run lint.
2. Test / home after the variable-based theme update:
   - light mode
   - dark mode
   - English
   - Arabic RTL
   - mobile layout
3. Test Home FeatureStrip as the only How-it-works workflow.
4. Verify WorkflowSection and SampleReportSection are not imported in HomeSections.
5. Test HomeIcons after replacing broken/custom paths.
6. Test SiteHeader after removing Improve CV from main nav and removing the nav box.
7. Test SiteFooter after compact dark premium cleanup.
8. Test /pricing after the white/light background update and section-based split.
9. Add/verify translation key home.header.actions.startAnalysis in EN/AR.
10. Test /analyze after the compact JobDescriptionCard and CSS update.
11. Do a compact pass on CvUploadCard.
12. Polish AnalysisPreviewPanel so the right sidebar matches the same product-card rhythm.
13. Test /results tabs:
   Overview
   Match Details
   Missing Skills
   Missing Keywords
   Recommendations
   Improved CV
   History
14. Check ScoreLiftPreview in /results overview on desktop and mobile.
15. Test /build-cv wizard flow:
   Profile → Next: Summary → Next: Experience → Next: Export.
16. Test /build-cv Live CV Preview while editing profile and summary fields.
17. Check light/dark mode for /analyze, /results, /build-cv, /improve-cv, and /pricing.
18. Check Arabic RTL for /analyze, /results, /build-cv, /improve-cv, and /pricing.
19. Clean translation keys:
   home.*
   analyze.*
   results.*
   improveCv.*
   buildCv.*
   pricing.*
20. Do not integrate backend yet.
```


---

## 1) Core Product Idea

ATS Platform is a **job-seeker-facing CV/JD matching platform**, not a recruiter ATS or HR dashboard.

Core flow:

```txt
CV + Job Description
→ AI Analysis
→ Match Score
→ Missing Skills / Keywords
→ Recommendations
→ Improve CV
→ Better CV
```

Main phases:

```txt
Phase 1: Analyze CV against JD and show match score + gaps + recommendations.
Phase 2: Improve the existing CV based on the target JD.
Phase 3: Build a professional CV from scratch based on the JD/job offer.
```

Tech stack:

```txt
Next.js + TypeScript + Tailwind CSS
react-i18next
Dark / Light theme
Arabic / English
RTL / LTR
```

---

## 2) Global Implementation Rules

Always use:

```tsx
const { t } = useTranslation("app");
t("dot.notated.key", { defaultValue: "..." });
```

Translation files:

```txt
public/locales/en/app.json
public/locales/ar/app.json
```

Rules:

```txt
- Namespace: app
- Dot-notated keys
- English/Arabic support
- RTL/LTR support
- Use logical utilities where needed: start-*, end-*, ps-*, pe-*, border-e
- Do not mix Arabic/English labels unless intentional.
- Backend is not integrated yet.
- Mock/fake submit is acceptable for UI stage.
```

Forms:

```txt
- Use noValidate.
- Use custom translated validation, not browser validation.
```

---

## 3) Global Design Identity

Design personality:

```txt
Clean
Compact
Calm
Realistic SaaS
Professional
Job-seeker focused
Not recruiter-dashboard-like
```

Avoid:

```txt
HR dashboards
Recruiter pipeline tables
Huge hero sections
Oversized cards
Heavy shadows
Too many gradients
Over-decorated AI visuals
Fake dashboard clutter
```

Preferred colors:

```txt
Accent: #ff5f72
Accent secondary: #ff7b86
Accent strong: #d94b5f

Light bg: #f7f9fc / #f8fafc
Light card: #ffffff
Light border: #d8e0ea / #dde5ee / #e4eaf2
Text: #121827
Muted: #526078 / #66758b

Dark bg: #070b16
Dark cards: white/[0.035] to white/[0.06]
Dark borders: white/10 to white/14
Dark muted: white/55 to white/70
```

Sizing:

```txt
Page max width:
  simple pages: 1180px–1220px
  complex pages: 1360px–1380px

Page padding:
  px-5 sm:px-6 lg:px-8
  py-8 to py-12

Card padding:
  p-4 to p-6

Radius:
  normal cards: rounded-[14px] to rounded-[18px]
  avoid rounded-[28px+] unless needed

Buttons:
  h-10 / h-11
  small buttons: h-8
```

---

## 4) Shared Product Components

Shared product UI lives in:

```txt
components/product/shared/
```

Current shared components:

```txt
ProductPageShell.tsx
ProductCard.tsx
ProductButton.tsx
ProductIconBadge.tsx
ProductScoreBar.tsx
ProductProgressBar.tsx
ProductStatusPill.tsx
ProductSectionHeader.tsx
```

Use them across:

```txt
/analyze
/results
/improve-cv
/build-cv
/pricing
```

### ProductPageShell

Use for page max-width and padding.

```tsx
<ProductPageShell size="wide">...</ProductPageShell>
<ProductPageShell size="default">...</ProductPageShell>
```

Current sizing:

```txt
wide    → max-w-[1380px]
default → max-w-[1220px]
```

Use `wide` for:

```txt
/analyze
/results
/improve-cv
/build-cv
```

Use `default` for:

```txt
/pricing
simple product pages
```

### ProductCard

Use instead of repeating card classes.

```tsx
<ProductCard className="p-4">...</ProductCard>
<ProductCard variant="soft" className="p-4">...</ProductCard>
```

Variants:

```txt
default
soft
strong
```

### ProductButton

Use instead of repeating button classes.

Variants:

```txt
primary
secondary
neutral
ghost
successSoft
warningSoft
```

Sizes:

```txt
sm
md
lg
```

Recommended small size:

```tsx
sm: "h-8 rounded-[8px] px-3 text-[11.5px]"
```

For suggestion buttons:

```tsx
className="min-w-[62px]"
```

### ProductIconBadge

Use for small icon containers.

Tones:

```txt
rose
emerald
amber
slate
```

### ProductScoreBar

Use for score bars:

```txt
Current match
After improvements
Skills match
Keyword match
ATS score
```

### ProductProgressBar

Use for progress:

```txt
CV parsing
analysis loading
setup progress
applied suggestions
```

### ProductStatusPill

Use for:

```txt
Preview only
ATS-friendly
High impact
Medium impact
Applied
Skipped
Ready
Locked
```

### ProductSectionHeader

Use for repeated section titles with optional description/action.

---

## 5) Page Splitting Strategy — Current Rule

Do **not** split every small component into its own file unless it will be reused.

Use **Section-based splitting**:

```txt
Good:
  Page.tsx
  Header.tsx
  Sidebar.tsx
  Editor.tsx
  Preview.tsx
  Recommendations.tsx
  Icons.tsx
  data.ts
  types.ts
  css/Page.module.css

Avoid:
  20 tiny files for every small card/button/row
```

When splitting any page:

```txt
1. Keep page-only state in the main Page component.
2. Move mock/static arrays to data.ts.
3. Move shared page types to types.ts.
4. Move local SVGs to Icons.tsx.
5. Use components/product/shared for generic UI.
6. CSS module should only contain page-specific helpers.
7. Do not duplicate generic card/button/progress CSS.
```

Shared vs page-specific:

```txt
Shared if:
- card shell
- button style
- progress/score bar
- status pill
- icon badge
- common page shell
- repeated section header

Page-specific if:
- business logic
- unique layout
- CV comparison
- truth guard
- page-specific mock content
- one-off form behavior
```

---

## 6) Auth Current State

Auth routes completed:

```txt
/login
/register
/forgot-password
/reset-password
/verify-otp
```

Auth folder structure:

```txt
components/auth/login
components/auth/register
components/auth/forgot-password
components/auth/reset-password
components/auth/verify-otp
components/auth/shared
components/icons/AuthIcons.tsx
components/providers/I18nProvider.tsx
components/providers/ThemeProvider.tsx
lib/i18n/client.ts
lib/validations/auth.ts
```

Auth features:

```txt
react-hook-form + zod
loading states
fake submit
theme toggle
language toggle
Arabic/English
RTL/LTR
dark/light
```

Theme storage:

```txt
ats_theme
```

Language storage:

```txt
app_lang
```

Auth background:

```txt
Dark: /images/ats-auth-background.svg
Light: /images/ats-auth-background-light.svg
```

Important:

```txt
Use AuthShell background via CSS-controlled layer:
<div className="auth-background-image pointer-events-none fixed inset-0 z-0" />
```

Do not use inline `backgroundImage`.

---

## 7) Analyze Page Current State

Route:

```txt
app/(site)/analyze/page.tsx
```

Main structure:

```txt
components/analyze/
  AnalyzePage.tsx
  AnalyzeHeader.tsx
  AnalyzeStepsBar.tsx
  CvUploadCard.tsx
  JobDescriptionCard.tsx
  AnalysisPreviewPanel.tsx
  AnalyzeStartCard.tsx
  AnalyzeTermsNote.tsx
  data.ts
  types.ts
  css/AnalyzePage.module.css
```

Analyze page should stay focused:

```txt
1. Upload CV
2. Paste Job Description
3. Start AI Analysis
```

Do not show fake final results before analysis.

Current behavior:

```txt
- User uploads CV.
- Fake CV parsing starts.
- User pastes JD or uses sample.
- Start AI Analysis enabled only when:
  CV exists
  CV parsing complete
  JD length > 40
- Clicking starts fake loading.
- After completion:
  router.push("/results")
```

Important states:

```ts
type AnalysisStatus = "idle" | "analyzing" | "done";

const [cvFile, setCvFile] = useState<UploadedCvFile | null>(null);
const [jdText, setJdText] = useState("");
const [processingStep, setProcessingStep] = useState<number>(-1);
const [processingProgress, setProcessingProgress] = useState(0);
const [analysisStatus, setAnalysisStatus] = useState<AnalysisStatus>("idle");
const [analysisProgress, setAnalysisProgress] = useState(0);
const [analysisRevealCount, setAnalysisRevealCount] = useState(0);
```

Timer rule:

```txt
Do not start fake loading by setState synchronously inside useEffect.
Start timers from event handlers only.
useEffect only for cleanup.
```

Removed from MVP:

```txt
Job URL
RoleDetailsCard
Detected profile widgets on input page
JD extraction heavy widgets
```

Right sidebar before analysis:

```txt
Analyses left
Setup progress
What you’ll get
Tips
Need help
```

---

## 8) Results Page Current State

Route:

```txt
app/(site)/results/page.tsx
```

Structure:

```txt
components/results/
  ResultsPage.tsx
  ResultsHeader.tsx
  ResultsTabs.tsx
  ResultsOverview.tsx
  ResultsTabContent.tsx
  data.ts
  types.ts
  css/ResultsPage.module.css

components/icons/ResultsIcons.tsx
```

Results page is mock/static UI only for now.

Important direction:

```txt
Clean user-facing report
No fixed left dashboard sidebar
Top horizontal analysis navigation
Advanced details behind tabs
```

First view should show:

```txt
Overall Match Score
Skills Match
Experience Match
Keyword Match
ATS Score
Strengths
Main Gaps
Missing Skills
Recommendations
```

Current tabs:

```txt
Overview
Match Details
Missing Skills 8
Missing Keywords 23
Recommendations
Improved CV
History
```

Charts:

```txt
Use SVG circular charts, not conic-gradient rings.
```

CTA:

```txt
Improve my CV → /improve-cv
```

Not integrated yet:

```txt
real CV data
real JD data
real AI analysis
download report
rescan
history
```

---

## 9) Build CV — Current Wizard Structure

Route:

```txt
app/(site)/build-cv/page.tsx
```

Current folder structure:

```txt
components/build-cv/
  BuildCvPage.tsx
  BuildCvHeader.tsx
  BuildCvSidebar.tsx
  BuildCvEditor.tsx
  BuildCvPreview.tsx
  BuildCvIcons.tsx
  data.ts
  types.ts
  css/
    BuildCvPage.module.css
```

Route file:

```tsx
import { BuildCvPage } from "@/components/build-cv/BuildCvPage";

export default function BuildCvRoutePage() {
  return <BuildCvPage />;
}
```

### Build CV UX direction

`/build-cv` is now a **wizard-style CV builder**.

Main behavior:

```txt
Step 1: Profile
Next → Step 2: Summary
Next → Step 3: Experience
Next → Step 4: Export
```

The center column should show **one step content at a time**, not all sections stacked under each other.

The right column should always show:

```txt
Live CV Preview
Match readiness / score preview
```

The preview updates instantly from:

```txt
form
summary
currentStep
```

### BuildCvPage.tsx

Responsible for:

```txt
currentStep state
form state
summary state
summaryCount
updateField()
updateSummary()
main layout only
```

Recommended state:

```ts
const [currentStep, setCurrentStep] = useState<BuildStepKey>("profile");
const [form, setForm] = useState<FormState>({...});
const [summary, setSummary] = useState("...");
const summaryCount = useMemo(() => summary.length, [summary]);
```

Important:

```txt
Do not put wizard card UI directly inside BuildCvPage.
Do not add backend/PDF logic here yet.
```

### BuildCvHeader.tsx

Contains:

```txt
Back to analysis
CV Builder eyebrow
Build a better CV for this job
Saved
Preview settings
Download CV
```

Uses:

```txt
ProductButton
ProductStatusPill
BuildCvIcon
```

### BuildCvSidebar.tsx

Contains internal components:

```txt
TargetJobCard
MatchFocusCard
NeedHelpCard
```

Uses:

```txt
ProductCard
ProductButton
ProductIconBadge
ProductStatusPill
```

Sidebar role:

```txt
Supporting context only.
Do not make it the main step navigation.
```

### BuildCvEditor.tsx

Contains internal components:

```txt
BuildStepper
PersonalInfoCard
SummaryCard
ExperienceCard
ExportCard
WizardActions
TextInput
SmallAction
```

Uses:

```txt
ProductCard
ProductButton
ProductStatusPill
ProductIconBadge
```

Render rule:

```tsx
{currentStep === "profile" ? <PersonalInfoCard /> : null}
{currentStep === "summary" ? <SummaryCard /> : null}
{currentStep === "experience" ? <ExperienceCard /> : null}
{currentStep === "export" ? <ExportCard /> : null}
```

Wizard buttons:

```txt
Back
Save & exit
Next: Summary
Next: Experience
Next: Export
Download CV
```

Button behavior:

```txt
- Back is disabled on Profile.
- Next changes currentStep.
- On Export, primary action label becomes Download CV.
- Keep this fake/UI-only for now.
```

### BuildStepper direction

Current steps:

```txt
Profile
Summary
Experience
Export
```

Important:

```txt
Use 4 steps only.
Do not use grid-cols-7.
Do not show Step 1 of 7.
Use Step 1 of 4, Step 2 of 4, Step 3 of 4, Step 4 of 4.
Stepper is progress display; main movement is Next / Back.
```

Types:

```ts
export type BuildStepKey = "profile" | "summary" | "experience" | "export";

export type StepItem = {
  key: BuildStepKey;
  label: string;
};
```

Data:

```ts
export const stepItems: StepItem[] = [
  { key: "profile", label: "Profile" },
  { key: "summary", label: "Summary" },
  { key: "experience", label: "Experience" },
  { key: "export", label: "Export" },
];
```

### BuildCvPreview.tsx

Contains internal components:

```txt
LiveCvPreview
MatchScorePreview
PreviewContact
PreviewSection
PreviewExperience
```

Uses:

```txt
ProductCard
ProductStatusPill
```

Receives:

```ts
form: FormState
summary: string
currentStep: BuildStepKey
```

Preview behavior:

```txt
- Sticky right column.
- Shows a clean ATS-friendly CV paper preview.
- Updates instantly when Profile or Summary fields change.
- Stays visible while moving through Profile / Summary / Experience / Export.
```

MatchScorePreview can use current step scoring:

```txt
profile: 72
summary: 78
experience: 84
export: 88
```

### data.ts

Contains:

```txt
stepItems
requiredSkillItems
previewSkillItems
summaryTipItems
previewExperienceItems
```

### types.ts

Contains:

```txt
BuildStepKey
IconName
FormState
StepItem
```

`IconName` should include all icons used by the build CV files:

```txt
arrowLeft
arrowBack
briefcase
check
document
download
expand
eye
fileText
globe
lightbulb
linkedin
mail
phone
pin
question
refresh
save
settings
sliders
spark
sparkles
target
user
wand
```

### BuildCvPage.module.css

Keep only page-specific helpers:

```txt
.buildPage
.input
.textarea
.stepLine
.cvPaper
.scoreRing
.scoreRingValue
.spinner
```

Do not put generic card/button styles here.

Build layout direction:

```txt
max-w-[1380px]
left sidebar: around 252px–265px
right preview: around 360px–390px
center: flexible
compact inputs/cards
```

Recommended grid:

```txt
xl:grid-cols-[252px_minmax(0,1fr)_360px]
2xl:grid-cols-[265px_minmax(0,1fr)_390px]
```

Current limitation:

```txt
UI-only
no real autosave
no validation
no PDF generation
no backend
```

---

## 10) Improve CV — Current Section-Based Structure

Route:

```txt
app/(site)/improve-cv/page.tsx
```

Current folder structure after reducing files:

```txt
components/improve-cv/
  ImproveCvPage.tsx
  ImproveCvHeader.tsx
  ImproveCvScore.tsx
  ImproveCvComparison.tsx
  ImproveCvRecommendations.tsx
  ImproveCvActions.tsx
  ImproveCvIcons.tsx
  data.ts
  types.ts
  css/
    ImproveCvPage.module.css
```

Route file:

```tsx
import { ImproveCvPage } from "@/components/improve-cv/ImproveCvPage";

export default function ImproveCvRoutePage() {
  return <ImproveCvPage />;
}
```

### ImproveCvPage.tsx

Responsible for:

```txt
statuses state
truthStatus state
appliedSuggestions memo
skippedSuggestions memo
score calculation
updateSuggestion()
main page layout only
```

Current logic:

```ts
const currentScore = 62;
const baseImprovedScore = 78;

const extraLift = appliedSuggestions.reduce(
  (sum, item) => sum + item.lift,
  0,
);

const improvedScore = Math.min(94, baseImprovedScore + extraLift);
const appliedCount = 3 + appliedSuggestions.length;
```

### types.ts

Contains:

```txt
SuggestionStatus
TruthStatus
IconName
SuggestionTone
Suggestion
```

### data.ts

Contains:

```txt
suggestions
keywordItems
```

Current suggestions:

```txt
Rewrite summary
Quantify achievements
Add missing JD keywords
Align with the target role
```

### ImproveCvHeader.tsx

Contains:

```txt
Back to analysis
CV improvement eyebrow
Improve your CV for this job
Replace CV
Improve all
```

### ImproveCvScore.tsx

Contains internal components:

```txt
ImproveCvScoreLiftCard
ScoreBlock
ImproveCvContextStrip
MiniInfoCard
```

This covers:

```txt
Current match
After improvements
Potential lift
CV under review
Target job
```

### ImproveCvComparison.tsx

Contains internal components:

```txt
ImproveCvComparison
CvColumn
OriginalCvContent
ImprovedCvContent
CvSection
ExperienceHeader
```

This covers:

```txt
CV changes preview
Original CV
Improved version
Missing from JD
Keywords added
```

### ImproveCvRecommendations.tsx

Contains internal components:

```txt
ImproveCvRecommendations
SuggestionCard
NextActionCard
```

This covers:

```txt
Recommended edits
Applied count
Progress bar
Apply / Edit / Skip
View all suggestions
Next step
Generate improved CV
```

Button polish:

```txt
ProductButton size="sm"
className="min-w-[62px]"
```

### ImproveCvActions.tsx

Contains internal components:

```txt
ImproveCvActions
TruthButton
```

This covers:

```txt
Truth guard
Suggested skill validation
Used in a project
Learned only
Not applicable
Not sure
```

### ImproveCvPage.module.css

Keep only page-specific helpers:

```txt
.improvePage
.softCard
.highlight
.scrollArea
.suggestionCard
.suggestionActions
.truthButton
mobile overrides
```

Do not put generic button/card/progress styles here.

Current limitation:

```txt
UI-only
mock CV content
mock recommendation logic
no real CV diff
no backend
no AI application of edits
```

---

## 11) Pricing Page Current State

Route:

```txt
app/(site)/pricing/page.tsx
```

Current structure:

```txt
components/pricing/
  PricingPage.tsx
  PricingHero.tsx
  PricingPlans.tsx
  PricingComparison.tsx
  PricingFaq.tsx
  data.ts
  types.ts
```

Route file:

```tsx
import { PricingPage } from "@/components/pricing/PricingPage";

export default function PricingRoutePage() {
  return <PricingPage />;
}
```

Pricing should be clean and identity-owned.

Page sections:

```txt
Centered hero
Three pricing cards
Trust/product signals row
Comparison table
FAQ
Small final CTA
```

Plans:

```txt
Free Scan
Targeted
Career Pack
```

Use:

```txt
ProductPageShell size="default"
ProductCard
ProductStatusPill
ProductSectionHeader
```

Visual direction after latest polish:

```txt
Light mode should be mostly white, not gray.
Use a very subtle coral glow behind the pricing hero.
Use bg-[linear-gradient(180deg,#ffffff_0%,#ffffff_48%,#fbfdff_100%)].
Do not make the page feel cold gray against white cards.
Dark mode can keep the existing deep navy gradient.
```

Avoid copying Jobscan visually.

---

## 12) SiteHeader / SiteFooter Direction

### SiteHeader

Latest header direction:

```txt
Light mode: clean white header, not gray.
Dark mode: dark glass header.
No boxed/pill wrapper around desktop nav.
Use inline nav items with simple coral active underline.
Right controls should be visually smaller.
Main CTA should be Start analysis → /analyze.
```

Current main nav items:

```txt
Home
Analysis
How It Works
Build CV
Pricing
```

Do not include in main nav:

```txt
Improve CV
```

Reason:

```txt
Improve CV is a post-results action reached from /results, not a primary entry point.
```

Recommended header values:

```txt
height: h-[60px]
container: max-w-[1380px]
background light: bg-white/96
border light: border-[#e7ecf3]
background dark: bg-[#050914]/92
brand logo: h-[31px] w-[31px]
nav gap: gap-7
nav item height: h-[60px]
nav text: text-[12.5px] font-black
active underline: bottom-0 h-[2px] bg-[#ff5f72]
AuthQuickControls wrapper: scale-[0.88] or scale-[0.82]
login button: h-9
CTA: h-9, bg-[#ff5f72], text Start analysis
```

Active nav logic must be precise:

```txt
/ active only when pathname === "/" and no hash.
/#features active only when pathname === "/" and hash === "#features".
/#how-it-works active only when pathname === "/" and hash === "#how-it-works".
/pricing active only when pathname startsWith("/pricing").
/analyze active only when pathname startsWith("/analyze").
/build-cv active only when pathname startsWith("/build-cv").
```

### SiteFooter

Footer should be:

```txt
dark premium
calm
#050914
subtle border
muted text
coral hover
compact newsletter input
```

---

## 13) Current Next Priorities

Recommended order:

```txt
1. Run npm run lint.
2. Test / home:
   - no duplicate local HomeHeader/HomeFooter
   - HomeSections order is clean
   - FeatureStrip is the only How-it-works workflow
   - light/dark variables affect all sections
   - Arabic RTL does not break connectors/spacing
3. Test HomeIcons after cleanup.
4. Test SiteHeader in light mode after removing the nav box and removing Improve CV from main nav.
5. Test SiteFooter after compact dark premium cleanup.
6. Test /pricing light background; it should feel white/clean, not gray.
7. Verify home.header.actions.startAnalysis exists in EN/AR translations.
8. Test /analyze after compact JobDescriptionCard and CSS update.
9. Do a compact pass on CvUploadCard.
10. Polish AnalysisPreviewPanel so the right sidebar matches the same product-card rhythm.
11. Test /results tabs and ScoreLiftPreview.
12. Test /build-cv wizard flow:
    Profile → Summary → Experience → Export.
13. Test /build-cv Live CV Preview while editing form and summary.
14. Check light/dark mode for /analyze, /results, /build-cv, /improve-cv, and /pricing.
15. Check Arabic RTL for /analyze, /results, /build-cv, /improve-cv, and /pricing.
16. Clean translation keys:
    home.*
    analyze.*
    results.*
    improveCv.*
    buildCv.*
    pricing.*
17. Do not integrate backend yet.
```

---

## 14) Master Prompt for Future Edits

Use this in a new chat when asking to edit files:

```txt
You are editing the ATS Platform frontend.

ATS Platform is a job-seeker-facing CV/JD matching platform, not an HR/recruiter dashboard.

Core flow:
CV + Job Description → AI Analysis → Match Score → Missing Skills / Keywords → Recommendations → Improve CV → Better CV.

Stack:
Next.js + TypeScript + Tailwind CSS.
Translations use react-i18next with namespace "app" and dot-notated keys.
Use useTranslation("app") and t("dot.key").
Support English/Arabic, RTL/LTR, and Dark/Light theme.

Design:
Clean, compact, calm, realistic SaaS.
Use coral/rose accent: #ff5f72 / #ff7b86 / #d94b5f.
Light background: #f8fafc.
Cards: white with subtle borders.
Dark: #070b16 and white/[0.035] cards.
Avoid recruiter dashboards, pipeline UI, huge hero sections, oversized cards, heavy shadows, and over-decorated AI widgets.

Components:
Use components/product/shared:
ProductPageShell, ProductCard, ProductButton, ProductIconBadge, ProductScoreBar, ProductProgressBar, ProductStatusPill, ProductSectionHeader.

Splitting strategy:
Use section-based splitting, not component-per-file.
Keep page state in Page.tsx.
Move mock arrays to data.ts.
Move page types to types.ts.
Move page SVGs to Icons.tsx.
Keep CSS module only for page-specific helpers.

When editing code:
Provide full files.
Explain changes briefly in Arabic.
For /results, keep the tabs:
Overview, Match Details, Missing Skills, Missing Keywords, Recommendations, Improved CV, History.
For /analyze, keep the input flow focused:
Upload CV, Job Description, Start AI Analysis.
For /pricing, keep the page mostly white in light mode with subtle coral glow, not gray.
For SiteHeader, do not include Improve CV in the main nav; it belongs after /results.
For /home, use CSS variables from HomePage.module.css:
--home-bg, --home-card, --home-text, --home-muted, --home-border, --home-accent.
For /home, do not render HomeHeader/HomeFooter locally because SiteHeader/SiteFooter come from the site layout.
For /home, FeatureStrip is the visual How-it-works workflow; avoid duplicating WorkflowSection.
For HomeIcons, keep clean consistent line icons with the existing icon names.
For /build-cv, use a wizard flow: Profile → Summary → Experience → Export. Show one active step at a time, move with Next/Back, keep Live CV Preview sticky on the right, and remove any Step 1 of 7 wording.
Do not integrate backend yet.
```
