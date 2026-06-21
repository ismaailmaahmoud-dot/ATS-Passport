"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AuthQuickControls } from "@/components/auth/shared/AuthQuickControls";
import { LogoMark } from "@/components/icons/HomeIcons";

const navItems = [
  {
    labelKey: "home.header.nav.home",
    defaultLabel: "Home",
    href: "/",
  },
  {
    labelKey: "home.header.nav.analysis",
    defaultLabel: "Analysis",
    href: "/analyze",
  },
  {
    labelKey: "home.header.nav.howItWorks",
    defaultLabel: "How It Works",
    href: "/#how-it-works",
  },
  {
    labelKey: "home.header.nav.buildCv",
    defaultLabel: "Build CV",
    href: "/build-cv",
  },
  {
    labelKey: "home.header.nav.pricing",
    defaultLabel: "Pricing",
    href: "/pricing",
  },
];

export function SiteHeader() {
  const { t } = useTranslation("app");
  const pathname = usePathname();
  const [currentHash, setCurrentHash] = useState("");

  useEffect(() => {
    function updateHash() {
      setCurrentHash(window.location.hash);
    }

    updateHash();
    window.addEventListener("hashchange", updateHash);

    return () => {
      window.removeEventListener("hashchange", updateHash);
    };
  }, []);

  function isActive(href: string) {
    if (href === "/") {
      return pathname === "/" && currentHash === "";
    }

    if (href.startsWith("/#")) {
      return pathname === "/" && currentHash === href.replace("/", "");
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#e7ecf3] bg-white/96 backdrop-blur-2xl transition [html[data-theme='dark']_&]:border-white/10 [html[data-theme='dark']_&]:bg-[#050914]/92">
      <div className="mx-auto flex h-[60px] w-full max-w-[1380px] items-center justify-between gap-5 px-5 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <LogoMark className="h-[31px] w-[31px]" />

          <span className="text-[18px] font-black tracking-[-0.035em] text-[#0b1020] transition [html[data-theme='dark']_&]:text-white">
            {t("home.header.brandName", {
              defaultValue: "ATS Platform",
            })}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 xl:flex">
          {navItems.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.labelKey}
                href={item.href}
                className={`relative inline-flex h-[60px] items-center text-[12.5px] font-black transition ${
                  active
                    ? "text-[#121827] [html[data-theme='dark']_&]:text-white"
                    : "text-[#526078] hover:text-[#121827] [html[data-theme='dark']_&]:text-white/58 [html[data-theme='dark']_&]:hover:text-white"
                }`}
              >
                {t(item.labelKey, {
                  defaultValue: item.defaultLabel,
                })}

                {active ? (
                  <span className="absolute bottom-0 start-0 h-[2px] w-full rounded-full bg-[#ff5f72] shadow-[0_0_14px_rgba(255,95,114,0.24)]" />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <div className="hidden origin-center scale-[0.88] md:block">
            <AuthQuickControls />
          </div>

          <Link
            href="/login"
            className="hidden h-9 items-center justify-center rounded-[10px] border border-[#e4eaf2] bg-white px-5 text-[12.5px] font-black text-[#121827] transition hover:border-[#d7dde7] hover:bg-[#f8fafc] [html[data-theme='dark']_&]:border-white/12 [html[data-theme='dark']_&]:bg-white/[0.035] [html[data-theme='dark']_&]:text-white [html[data-theme='dark']_&]:hover:border-white/20 [html[data-theme='dark']_&]:hover:bg-white/[0.07] lg:inline-flex"
          >
            {t("home.header.actions.login", {
              defaultValue: "Log in",
            })}
          </Link>

          <Link
            href="/analyze"
            className="inline-flex h-9 items-center justify-center rounded-[10px] bg-[#ff5f72] px-5 text-[12.5px] font-black text-white shadow-[0_8px_20px_rgba(255,95,114,0.16)] transition hover:-translate-y-0.5 hover:bg-[#d94b5f]"
          >
            {t("home.header.actions.startAnalysis", {
              defaultValue: "Start analysis",
            })}
          </Link>
        </div>
      </div>
    </header>
  );
}
