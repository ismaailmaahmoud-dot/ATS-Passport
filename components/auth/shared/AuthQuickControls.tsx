import { AuthLanguageToggle } from "@/components/auth/shared/AuthLanguageToggle";
import { AuthThemeToggle } from "@/components/auth/shared/AuthThemeToggle";

export function AuthQuickControls() {
  return (
    <div className="inline-flex items-center gap-2 sm:gap-2.5">
      <AuthThemeToggle />

      <span className="hidden h-7 w-px bg-[var(--auth-border)] sm:block" />

      <AuthLanguageToggle />
    </div>
  );
}
