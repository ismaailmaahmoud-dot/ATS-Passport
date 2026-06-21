# ATS Platform — Auth UI Context

## Project idea

ATS Platform is not a recruiter/company ATS dashboard. It is for a normal user who wants to compare their CV against a Job Description / Job Offer and improve their chances before applying.

Core product flow:

```txt
CV + JD → AI Analysis → Match Score → Missing Skills / Keywords → Improvements → Better CV
```

Main phases:

1. **Phase 1:** Upload CV + JD, then show match score, strengths, missing skills/keywords, analysis, and recommendations.
2. **Phase 2:** Improve the existing CV based on the target JD.
3. **Phase 3:** Build a professional CV from scratch based on the Job Offer / JD.

Stack:

```txt
Next.js + TypeScript + Tailwind CSS
```

Fonts:

```txt
Arabic: Cairo
English: Geist
Mono: Geist Mono
```

Font implementation notes:

- `app/layout.tsx` imports `Cairo`, `Geist`, and `Geist_Mono` from `next/font/google`.
- `Cairo` uses `variable: "--font-cairo"` and subsets `["arabic", "latin"]`.
- `Geist` uses `variable: "--font-geist-sans"`.
- `globals.css` uses:
  ```css
  --app-font-english: var(--font-geist-sans);
  --app-font-arabic: var(--font-cairo);
  --app-font-active: var(--font-geist-sans);
  ```
- When `html[lang="ar"]` or `html[dir="rtl"]` is active, the app switches to Cairo.
- Inputs, buttons, selects, and placeholders should inherit the active font.

---

## Auth work completed

We built the full Auth UI structure and made it ready for:

- Login
- Register
- Forgot Password
- Reset Password
- Verify OTP
- English / Arabic translation
- RTL / LTR direction
- Dark / Light theme
- Validation
- Loading states
- Shared reusable components
- Clean folder structure

No backend integration has been done yet. Submit actions are temporary fake async actions using `setTimeout` and route navigation.

---

## Final auth routes

```txt
/login
/register
/forgot-password
/reset-password
/verify-otp
```

Temporary route flow:

```txt
/login
  ├── Create account → /register
  └── Forgot password → /forgot-password

/register
  ├── Submit valid form → /verify-otp
  └── Login → /login

/forgot-password
  ├── Submit valid email → /reset-password
  └── Back to login → /login

/reset-password
  ├── Submit valid passwords → /login
  └── Back to login → /login

/verify-otp
  ├── Submit valid 6-digit code → /login
  ├── Resend code → UI only for now
  └── Change email → /register
```

---

## Auth folder structure

```txt
components/
  auth/
    login/
      AuthLoginCard.tsx
      AuthLoginBrandPanel.tsx

    register/
      AuthRegisterCard.tsx

    forgot-password/
      AuthForgotPasswordCard.tsx
      AuthForgotBrandPanel.tsx

    reset-password/
      AuthResetPasswordCard.tsx
      AuthResetPasswordBrandPanel.tsx

    verify-otp/
      AuthOtpCard.tsx
      AuthOtpInput.tsx
      AuthOtpNotice.tsx
      AuthOtpActions.tsx
      AuthOtpBrandPanel.tsx

    shared/
      AuthShell.tsx
      AuthField.tsx
      AuthPasswordField.tsx
      AuthButton.tsx
      AuthAlert.tsx
      AuthServiceCards.tsx
      AuthProductPreview.tsx
      AuthMobileBrand.tsx
      AuthLanguageToggle.tsx
      AuthThemeToggle.tsx
      AuthQuickControls.tsx

  icons/
    AuthIcons.tsx

  providers/
    I18nProvider.tsx
    ThemeProvider.tsx

lib/
  i18n/
    client.ts

  validations/
    auth.ts

public/
  images/
    ats-auth-background.svg
    ats-auth-background-light.svg

  locales/
    en/
      app.json
    ar/
      app.json
```

---

## Pages structure

Each auth page uses `AuthShell` with a left-side preview/brand panel and a right-side form card.

Example:

```tsx
import { AuthShell } from "@/components/auth/shared/AuthShell";
import { AuthLoginCard } from "@/components/auth/login/AuthLoginCard";
import { AuthLoginBrandPanel } from "@/components/auth/login/AuthLoginBrandPanel";

export default function LoginPage() {
  return (
    <AuthShell preview={<AuthLoginBrandPanel />}>
      <AuthLoginCard />
    </AuthShell>
  );
}
```

Page mapping:

```txt
app/login/page.tsx
  preview: AuthLoginBrandPanel
  card: AuthLoginCard

app/register/page.tsx
  preview: AuthLoginBrandPanel
  card: AuthRegisterCard

app/forgot-password/page.tsx
  preview: AuthForgotBrandPanel
  card: AuthForgotPasswordCard

app/reset-password/page.tsx
  preview: AuthResetPasswordBrandPanel
  card: AuthResetPasswordCard

app/verify-otp/page.tsx
  preview: AuthOtpBrandPanel
  card: AuthOtpCard
```

---

## AuthShell behavior

`AuthShell` is the base layout for all auth screens.

It handles:

- Full-screen auth layout.
- Background image.
- Dark / Light theme background.
- Left preview panel.
- Right form panel.
- Mobile brand header.
- Theme toggle.
- Language toggle.

Important notes:

- Background image is controlled from CSS variables, not inline style.
- Dark uses `/images/ats-auth-background.svg`.
- Light uses `/images/ats-auth-background-light.svg`.
- Background image and overlay should be fixed so scrolling pages do not break the background:
  ```tsx
  <div className="auth-background-image pointer-events-none fixed inset-0 z-0" />
  <div className="auth-overlay pointer-events-none fixed inset-0 z-0" />
  ```
- `AuthShell` should use `min-h-[100svh]`, not `h-screen`, so long pages like `/register` can scroll safely.
- Controls should not be fixed over the card on tablet/mobile. Keep them in the normal layout above the form card unless a page-specific design needs otherwise.
- Left preview panel is hidden under `lg`; mobile uses `AuthMobileBrand`.
- Direction-aware positioning should use `end-0`, `start-5`, `pe-*`, `ps-*`, `border-e` where possible.

---

## Theme system

We added a custom theme system.

Provider:

```txt
components/providers/ThemeProvider.tsx
```

Theme values:

```ts
type Theme = "dark" | "light";
```

Storage key:

```txt
ats_theme
```

The provider:

- Reads theme from `localStorage`.
- Defaults to `dark`.
- Applies theme to `<html data-theme="dark">` or `<html data-theme="light">`.
- Exposes `theme`, `toggleTheme()`, and `setTheme()`.

Theme toggle:

```txt
components/auth/shared/AuthThemeToggle.tsx
```

Theme + language controls:

```txt
components/auth/shared/AuthQuickControls.tsx
```

- `AuthQuickControls` combines `AuthThemeToggle` and `AuthLanguageToggle`.
- `SunIcon` and `MoonIcon` live in `components/icons/AuthIcons.tsx`, not inside `AuthThemeToggle`.
- The theme toggle uses icons only, not `Dark / Light` text, to keep the UI compact.


Design decision:

- Dark mode keeps the existing colors exactly.
- Light mode is the new designed mode and should use soft white cards, subtle borders, clean shadows, and the same accent color family.

---

## Global CSS theme variables

The auth system depends on CSS variables inside `app/globals.css`.

Important variables:

```css
--auth-bg
--auth-text
--auth-muted
--auth-soft-muted
--auth-card
--auth-card-strong
--auth-card-soft
--auth-border
--auth-border-strong
--auth-input
--auth-input-focus
--auth-divider
--auth-shadow
--auth-accent
--auth-accent-strong
--auth-accent-soft
--auth-background-image
--auth-background-size
--auth-background-opacity
--auth-background-filter
```

Dark background image:

```css
--auth-background-image: url("/images/ats-auth-background.svg");
```

Light background image:

```css
--auth-background-image: url("/images/ats-auth-background-light.svg");
```

Latest background behavior:

- Auth background layers should be fixed behind the page content:
  ```tsx
  <div className="auth-background-image pointer-events-none fixed inset-0 z-0" />
  <div className="auth-overlay pointer-events-none fixed inset-0 z-0" />
  ```
- Auth content scrolls above the fixed background.
- Use `min-h-[100svh]` instead of `h-screen` for mobile/tablet safety.
- For background image sizing:
  - Mobile / tablet / small laptop: `background-size: cover`.
  - Large desktop only: use `var(--auth-background-size)`.
- Recommended CSS:
  ```css
  .auth-background-image {
    background-image: var(--auth-background-image);
    background-size: cover;
    background-position: center center;
    background-repeat: no-repeat;
    opacity: var(--auth-background-opacity);
    filter: var(--auth-background-filter);
    will-change: transform;
  }

  @media (min-width: 1440px) {
    .auth-background-image {
      background-size: var(--auth-background-size);
    }
  }
  ```

---

## Translation system

We added `react-i18next`.

Packages:

```txt
i18next
react-i18next
```

Translation config:

```txt
lib/i18n/client.ts
```

Provider:

```txt
components/providers/I18nProvider.tsx
```

Language storage key:

```txt
app_lang
```

Namespace:

```txt
app
```

Translation files:

```txt
public/locales/en/app.json
public/locales/ar/app.json
```

Language behavior:

- English: `lang="en"` and `dir="ltr"`.
- Arabic: `lang="ar"` and `dir="rtl"`.

Language toggle:

```txt
components/auth/shared/AuthLanguageToggle.tsx
```

Current language toggle behavior:

- It is a toggle, not a dropdown.
- It shows the next language, not the current language:
  - Current English → button shows `🇪🇬 AR`.
  - Current Arabic → button shows `🇺🇸 EN`.
- It updates:
  ```ts
  document.documentElement.lang
  document.documentElement.dir
  localStorage.setItem("app_lang", nextLanguage)
  ```
- `aria-label` and `title` should be translated with `t()`.


---

## Translation keys covered

Translation files include keys for:

```txt
auth.brand
auth.login
auth.register
auth.forgot
auth.reset
auth.otp
auth.fields
auth.placeholders
auth.links
auth.validation

auth.loginBrand
auth.forgotBrand
auth.resetBrand
auth.otpBrand

auth.productPreview
auth.services

home.header
home.footer
```

Style preference:

- Use the `app` namespace.
- Use dot-notated keys, for example:

```txt
auth.login.title
auth.fields.email
auth.validation.email
```

---

## Validation system

We added:

```txt
react-hook-form
zod
@hookform/resolvers
```

Validation file:

```txt
lib/validations/auth.ts
```

Schemas:

```ts
createLoginSchema(t)
createRegisterSchema(t)
createForgotPasswordSchema(t)
createResetPasswordSchema(t)
createOtpSchema(t)
```

Form value types:

```ts
LoginFormValues
RegisterFormValues
ForgotPasswordFormValues
ResetPasswordFormValues
OtpFormValues
```

Validation behavior:

```txt
Login:
- email required + valid email
- password required

Register:
- fullName required + min 2 characters
- email required + valid email
- password min 8 characters
- confirmPassword required
- confirmPassword must match password

Forgot Password:
- email required + valid email

Reset Password:
- password min 8 characters
- confirmPassword required
- confirmPassword must match password

OTP:
- code must be exactly 6 digits
```

Important:

All forms use:

```tsx
noValidate
```

This disables native browser validation so only our custom translated errors appear.

---

## Loading states

All form buttons use:

```txt
components/auth/shared/AuthButton.tsx
```

It supports:

```ts
isLoading?: boolean
disabled?: boolean
```

During submit:

- Button is disabled.
- Spinner appears.
- Arrow disappears.

Forms use:

```ts
formState: { errors, isSubmitting }
```

and pass:

```tsx
<AuthButton isLoading={isSubmitting} />
```

---

## Shared auth components

### AuthField

```txt
components/auth/shared/AuthField.tsx
```

Used for normal inputs.

Supports:

```ts
label
icon
rightLabel
endIcon
error
```

Theme-ready:

- Uses `var(--auth-input)`.
- Uses `var(--auth-text)`.
- Uses `var(--auth-border)`.
- Uses `var(--auth-muted)`.
- Uses logical RTL classes like `start-5`, `end-5`, `ps-14`, `pe-14`.

### AuthPasswordField

Wraps `AuthField`.

Features:

- Show / hide password.
- Uses `EyeIcon`, `EyeOffIcon`, and `LockIcon`.
- `EyeOffIcon` should visually match `EyeIcon` and only add a diagonal slash.
- Theme-ready colors.

### AuthButton

Features:

- Gradient accent button.
- Loading state.
- Disabled state.
- Optional arrow support using:
  ```ts
  showArrow?: boolean
  ```
- Use `showArrow={false}` for direct actions such as reset password / change password / send reset link.
- RTL arrow support when arrows are enabled.

### AuthAlert

Small info/error/success notes.

Types:

```ts
"info" | "error" | "success"
```

### AuthMobileBrand

Visible only on mobile because left panel is hidden under `lg`.

Uses:

```txt
auth.brand.name
auth.brand.workspace
```

### AuthServiceCards

Small service cards under Login:

```txt
Analyze CV
Improve CV
Build CV
```

Translated and theme-ready.

### AuthProductPreview

Mock preview on left panel representing the actual ATS product:

- Uploaded CV
- Target Job
- Overall Match Score
- Skills Match
- Experience Match
- Keywords Match
- Missing Keywords
- AI Recommendation

This must always communicate:

```txt
CV + JD → AI Analysis → Match Score → Missing Skills → Improvements → Better CV
```

---

## Current UI style

Dark mode:

- Keep current dark colors.
- Background: `#070b16`.
- Accent: `#ff7b86 / #d94b5f`.
- Glass cards.
- Soft dark cards.
- Same existing look.

Light mode:

- Inspired by the reference image.
- White / soft gray background.
- Soft cards.
- Subtle borders.
- Clear dark text.
- Light SVG background: `ats-auth-background-light.svg`.

---

## Important UI direction

Do not make the project look like an HR/recruiter dashboard.

The design should always feel user-focused:

```txt
Upload my CV
Add target job
See my match
Know what is missing
Improve my CV
Apply better
```

Avoid:

- HR dashboard feel.
- Recruiter tables.
- Company hiring pipeline UI.
- Heavy floating dashboard widgets.
- Too many arrows.
- Overly AI-generated decorative layouts.

Prefer:

- Clean layout.
- Strong but calm UI.
- Realistic SaaS design.
- Simple CSS.
- Light mode with dark/accent touches.
- Clear product preview.

---

## Home page shared layout updates

The home page now also uses translation and shared controls.

Completed / planned shared components:

```txt
components/home/SiteHeader.tsx
components/home/SiteFooter.tsx
components/icons/HomeIcons.tsx
```

### SiteHeader

- Should be a client component because it uses `useTranslation("app")`.
- Uses translated navigation keys:
  ```txt
  home.header.brandName
  home.header.nav.home
  home.header.nav.features
  home.header.nav.howItWorks
  home.header.nav.analysis
  home.header.nav.improveCv
  home.header.nav.buildCv
  home.header.nav.pricing
  home.header.actions.login
  home.header.actions.getStarted
  ```
- Includes:
  - Logo
  - Navigation links
  - Login button
  - Get Started button
  - `AuthQuickControls` for theme + language
- Use logical positioning/classes where possible:
  - `start-0` instead of `left-0`
  - `text-start`
  - `pe-*` / `ps-*`

### SiteFooter

- Should be a client component because it uses `useTranslation("app")`.
- Uses translated footer keys:
  ```txt
  home.footer.brandName
  home.footer.description
  home.footer.product.*
  home.footer.company.*
  home.footer.resources.*
  home.footer.legal.*
  home.footer.newsletter.*
  home.footer.copyright
  home.footer.bottomText
  ```
- Newsletter form currently prevents default submit only.
- Backend/API for newsletter is not integrated yet.

### Home translation placement

In both files:

```txt
public/locales/en/app.json
public/locales/ar/app.json
```

Add `home` beside `auth`, not inside `auth`:

```json
{
  "auth": {},
  "home": {
    "header": {},
    "footer": {}
  }
}
```

Do not create duplicate `home` or duplicate `auth` objects.

---

## Latest UI fixes completed

- Adopted fonts:
  ```txt
  Arabic: Cairo
  English: Geist
  ```
- Added/updated global font switching in `globals.css`.
- Added compact `AuthQuickControls`.
- Updated language toggle:
  - Flag + target language.
  - No dropdown arrow.
  - Shows `AR` when current language is English.
  - Shows `EN` when current language is Arabic.
- Moved `SunIcon` and `MoonIcon` into `components/icons/AuthIcons.tsx`.
- Updated `EyeOffIcon` to match `EyeIcon` with only a slash difference.
- Updated `AuthButton` to support optional arrows.
- Removed arrows from direct password actions where needed.
- Fixed register page scroll by avoiding `h-screen overflow-hidden`.
- Fixed auth background behavior on scroll using fixed background layers.
- Improved tablet/background sizing using `background-size: cover` until `1440px`.
- Added home header/footer translation plan and shared controls.

---

## Backend status

No backend integration yet.

Current forms use fake submit:

```ts
await new Promise((resolve) => setTimeout(resolve, 800));
```

Temporary navigation:

```ts
router.push("/verify-otp")
router.push("/reset-password")
router.push("/login")
```

Future backend endpoints may be:

```txt
POST /auth/login
POST /auth/register
POST /auth/verify-otp
POST /auth/resend-otp
POST /auth/forgot-password
POST /auth/reset-password
GET /auth/me
POST /auth/logout
```

---

## Current next steps

Recommended next steps:

1. Run:

```bash
npm run lint
npm run dev
```

2. Test:

```txt
/login
/register
/forgot-password
/reset-password
/verify-otp
```

3. Check all combinations:

```txt
Dark + English
Dark + Arabic
Light + English
Light + Arabic
```

4. Verify:

```txt
Validation messages
Loading states
RTL layout
Language toggle
Theme toggle
All links
All background images
Auth background scroll behavior
Mobile / tablet / desktop responsiveness
Home header translation
Home footer translation
```

5. After Auth UI is fully approved, start the next main product page:

```txt
CV + JD Upload / Analyze Page
```

Suggested first app page after login:

```txt
/analyze
```

Core Analyze page should include:

```txt
Upload CV
Paste / upload Job Description
Start AI Analysis
Show Match Score
Show Missing Skills
Show Strengths
Show Recommendations
```

---

## Known implementation notes

- Prefer theme variables instead of hardcoded colors in auth files.
- Use `text-[color:var(--auth-text)]` and `bg-[var(--auth-card)]`.
- Use logical RTL utilities:
  - `start-*`
  - `end-*`
  - `ps-*`
  - `pe-*`
  - `border-e`
- Keep the dark theme visually unchanged.
- Only improve/build the light theme.
- Keep Arabic translations professional and concise.
- Use `useTranslation("app")`.
- Use `t("dot.notated.key")`.
- Use `noValidate` on forms.
- Do not integrate backend yet.
