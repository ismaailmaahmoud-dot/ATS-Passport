import Link from "next/link";
import type { ReactNode } from "react";

type AuthLinkButtonProps = {
  href: string;
  children: ReactNode;
};

export function AuthLinkButton({ href, children }: AuthLinkButtonProps) {
  return (
    <Link
      href={href}
      className="group flex h-[56px] w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#ff7b86] to-[#d94b5f] text-[15px] font-bold text-white shadow-xl shadow-[#d94b5f]/25 transition hover:-translate-y-0.5 hover:shadow-[#d94b5f]/35"
    >
      <span>{children}</span>

      <span className="text-xl leading-none transition group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}
