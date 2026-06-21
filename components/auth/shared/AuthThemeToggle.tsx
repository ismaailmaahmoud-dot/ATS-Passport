"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "@/components/icons/AuthIcons";
import { useTheme } from "@/components/providers/ThemeProvider";

export function AuthThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Change theme"
      suppressHydrationWarning
      className="inline-flex h-9 w-[92px] items-center rounded-full border border-[color:var(--auth-border)] bg-[var(--auth-card)] p-1 shadow-[0_8px_22px_rgba(15,23,42,0.08)] transition hover:border-[color:var(--auth-border-strong)]"
    >
      <span
        suppressHydrationWarning
        className={`grid h-7 flex-1 place-items-center rounded-full transition ${
          mounted && !isDark
            ? "bg-[var(--auth-accent)] text-white shadow-md shadow-[#d94b5f]/25"
            : "text-[color:var(--auth-muted)]"
        }`}
      >
        <SunIcon />
      </span>

      <span
        suppressHydrationWarning
        className={`grid h-7 flex-1 place-items-center rounded-full transition ${
          mounted && isDark
            ? "bg-[var(--auth-accent)] text-white shadow-md shadow-[#d94b5f]/25"
            : "text-[color:var(--auth-muted)]"
        }`}
      >
        <MoonIcon />
      </span>
    </button>
  );
}
