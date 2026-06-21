import type { ReactNode } from "react";
import type { HomeIconName } from "./types";

function BaseIcon({
  children,
  className = "h-5 w-5",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.9"
      viewBox="0 0 24 24"
    >
      {children}
    </svg>
  );
}

export function HomeIcon({
  name,
  className,
}: {
  name: HomeIconName;
  className?: string;
}) {
  switch (name) {
    case "spark":
      return (
        <BaseIcon className={className}>
          <path d="M12 3.5l1.55 4.05L17.6 9.1l-4.05 1.55L12 14.7l-1.55-4.05L6.4 9.1l4.05-1.55L12 3.5z" />
          <path d="M18.2 14.8l.75 1.95 1.95.75-1.95.75-.75 1.95-.75-1.95-1.95-.75 1.95-.75.75-1.95z" />
          <path d="M5.7 15.2l.55 1.45 1.45.55-1.45.55-.55 1.45-.55-1.45-1.45-.55 1.45-.55.55-1.45z" />
        </BaseIcon>
      );

    case "check":
      return (
        <BaseIcon className={className}>
          <path d="M20 6.5 9.5 17 4 11.5" />
        </BaseIcon>
      );

    case "upload":
      return (
        <BaseIcon className={className}>
          <path d="M12 15V4" />
          <path d="m7.5 8.5 4.5-4.5 4.5 4.5" />
          <path d="M5 16.5v2.25A1.75 1.75 0 0 0 6.75 20.5h10.5A1.75 1.75 0 0 0 19 18.75V16.5" />
        </BaseIcon>
      );

    case "doc":
      return (
        <BaseIcon className={className}>
          <path d="M7 3.5h7l4 4v13H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2z" />
          <path d="M14 3.5v4h4" />
          <path d="M8.5 12h7" />
          <path d="M8.5 15.5h7" />
          <path d="M8.5 19h4.5" />
        </BaseIcon>
      );

    case "pdf":
      return (
        <BaseIcon className={className}>
          <path d="M7 3.5h7l4 4v13H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2z" />
          <path d="M14 3.5v4h4" />
          <path d="M8 15.5v-3h1.15a1.1 1.1 0 0 1 0 2.2H8" />
          <path d="M12 12.5v3h.9a1.5 1.5 0 0 0 0-3H12z" />
          <path d="M16 15.5v-3h2" />
          <path d="M16 14h1.5" />
        </BaseIcon>
      );

    case "search":
      return (
        <BaseIcon className={className}>
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4 4" />
        </BaseIcon>
      );

    case "chart":
      return (
        <BaseIcon className={className}>
          <path d="M4.5 19.5V5" />
          <path d="M4.5 19.5h15" />
          <path d="M8 15.5l3.2-3.2 3 2.2 4.8-7" />
          <path d="M17 7.5h2v2" />
        </BaseIcon>
      );

    case "target":
      return (
        <BaseIcon className={className}>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="3.2" />
          <path d="M12 2.75v2.5" />
          <path d="M21.25 12h-2.5" />
          <path d="M12 21.25v-2.5" />
          <path d="M2.75 12h2.5" />
        </BaseIcon>
      );

    case "report":
      return (
        <BaseIcon className={className}>
          <path d="M6.5 3.5h11A1.5 1.5 0 0 1 19 5v14a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19V5a1.5 1.5 0 0 1 1.5-1.5z" />
          <path d="M8.5 8h7" />
          <path d="M8.5 12h7" />
          <path d="M8.5 16h4.5" />
        </BaseIcon>
      );

    case "score":
      return (
        <BaseIcon className={className}>
          <path d="M4.5 14.5a7.5 7.5 0 1 1 15 0" />
          <path d="M7 18.5h10" />
          <path d="m12 14 3.5-4" />
          <path d="M12 14h.01" />
        </BaseIcon>
      );

    case "keyword":
      return (
        <BaseIcon className={className}>
          <path d="M4.5 7h15" />
          <path d="M4.5 12h9" />
          <path d="M4.5 17h6" />
          <circle cx="17.5" cy="15.5" r="2.5" />
          <path d="m19.3 17.3 1.7 1.7" />
        </BaseIcon>
      );

    case "shield":
      return (
        <BaseIcon className={className}>
          <path d="M12 21s7-3.6 7-9V5.5L12 3 5 5.5V12c0 5.4 7 9 7 9z" />
          <path d="m8.8 12 2.1 2.1 4.4-4.6" />
        </BaseIcon>
      );

    case "gap":
      return (
        <BaseIcon className={className}>
          <path d="M5 7h8" />
          <path d="M5 12h11" />
          <path d="M5 17h6" />
          <path d="M18 8v8" />
          <path d="m15.5 13.5 2.5 2.5 2.5-2.5" />
        </BaseIcon>
      );

    case "action":
      return (
        <BaseIcon className={className}>
          <path d="M13 3.5 5 13h6l-1 7.5 8-10h-6l1-7z" />
        </BaseIcon>
      );

    case "compare":
      return (
        <BaseIcon className={className}>
          <path d="M6 5h12" />
          <path d="M6 19h12" />
          <path d="M8 9h4" />
          <path d="M8 15h4" />
          <path d="M16 9h.01" />
          <path d="M16 15h.01" />
          <path d="M14 8l2 2 3-3" />
          <path d="M14 14l2 2 3-3" />
        </BaseIcon>
      );

    case "lock":
      return (
        <BaseIcon className={className}>
          <path d="M7 10V8a5 5 0 0 1 10 0v2" />
          <rect x="5" y="10" width="14" height="10" rx="2" />
          <path d="M12 14v2.5" />
        </BaseIcon>
      );

    case "magic":
      return (
        <BaseIcon className={className}>
          <path d="m4 20 10.5-10.5" />
          <path d="m12.5 7.5 4 4" />
          <path d="M15.5 3.5v2" />
          <path d="M15.5 13.5v2" />
          <path d="M10.5 8.5h-2" />
          <path d="M22.5 8.5h-2" />
          <path d="m19.1 4.9-1.4 1.4" />
          <path d="m13.3 10.7-1.4 1.4" />
          <path d="m11.9 4.9 1.4 1.4" />
          <path d="m17.7 10.7 1.4 1.4" />
        </BaseIcon>
      );

    case "arrowRight":
      return (
        <BaseIcon className={className}>
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </BaseIcon>
      );

    default:
      return null;
  }
}
