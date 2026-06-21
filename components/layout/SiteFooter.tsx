"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useTranslation } from "react-i18next";
import { LogoMark } from "@/components/icons/HomeIcons";

type FooterLink = {
  labelKey: string;
  defaultLabel: string;
  href: string;
};

type FooterGroup = {
  titleKey: string;
  defaultTitle: string;
  links: FooterLink[];
};

const footerGroups: FooterGroup[] = [
  {
    titleKey: "home.footer.product.title",
    defaultTitle: "Product",
    links: [
      {
        labelKey: "home.footer.product.analyzeCv",
        defaultLabel: "Analyze CV",
        href: "/analyze",
      },
      {
        labelKey: "home.footer.product.analysis",
        defaultLabel: "Sample Results",
        href: "/results",
      },
      {
        labelKey: "home.footer.product.improveCv",
        defaultLabel: "Improve CV",
        href: "/improve-cv",
      },
      {
        labelKey: "home.footer.product.buildCv",
        defaultLabel: "Build CV",
        href: "/build-cv",
      },
    ],
  },
  {
    titleKey: "home.footer.platform.title",
    defaultTitle: "Platform",
    links: [
      {
        labelKey: "home.footer.platform.features",
        defaultLabel: "Features",
        href: "/#features",
      },
      {
        labelKey: "home.footer.platform.howItWorks",
        defaultLabel: "How it works",
        href: "/#how-it-works",
      },
      {
        labelKey: "home.footer.platform.pricing",
        defaultLabel: "Pricing",
        href: "/pricing",
      },
      {
        labelKey: "home.footer.platform.faq",
        defaultLabel: "FAQ",
        href: "/#faq",
      },
    ],
  },
  {
    titleKey: "home.footer.legal.title",
    defaultTitle: "Legal",
    links: [
      {
        labelKey: "home.footer.legal.privacy",
        defaultLabel: "Privacy Policy",
        href: "/privacy-policy",
      },
      {
        labelKey: "home.footer.legal.terms",
        defaultLabel: "Terms of Service",
        href: "/terms-of-service",
      },
    ],
  },
];

export function SiteFooter() {
  const { t } = useTranslation("app");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email.trim()) return;

    setSubmitted(true);
    setEmail("");
  }

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#050914] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_0%,rgba(255,95,114,0.15),transparent_34%),radial-gradient(circle_at_92%_18%,rgba(255,123,134,0.08),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.035),transparent_36%)]" />

      <div className="relative mx-auto max-w-[1360px] px-5 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.85fr_0.85fr_0.75fr_1.25fr]">
          <div className="max-w-sm lg:pe-6">
            <Link href="/" className="flex w-fit items-center gap-3">
              <LogoMark className="h-10 w-10 shrink-0" />

              <span className="text-xl font-semibold tracking-[-0.035em] text-white">
                {t("home.footer.brandName", {
                  defaultValue: "ATS Platform",
                })}
              </span>
            </Link>

            <p className="mt-4 text-sm font-medium leading-7 text-white/58">
              {t("home.footer.description", {
                defaultValue:
                  "AI-powered CV and job description matching to help job seekers understand their fit and improve before applying.",
              })}
            </p>

            <div className="mt-5 inline-flex items-center rounded-full border border-[#ff5f72]/20 bg-[#ff5f72]/10 px-3 py-1.5 text-xs font-semibold text-[#ff9aa6]">
              {t("home.footer.positioning", {
                defaultValue: "Built for job seekers, not recruiters",
              })}
            </div>
          </div>

          {footerGroups.map((group) => (
            <div key={group.titleKey}>
              <p className="text-[13px] font-semibold leading-none tracking-[-0.01em] text-white/82">
                {t(group.titleKey, { defaultValue: group.defaultTitle })}
              </p>

              <div className="mt-4 grid gap-3">
                {group.links.map((link) => (
                  <Link
                    key={link.labelKey}
                    href={link.href}
                    className="text-sm font-medium text-white/58 transition hover:text-[#ff7b86]"
                  >
                    {t(link.labelKey, { defaultValue: link.defaultLabel })}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <div>
            <p className="text-[13px] font-semibold leading-none tracking-[-0.01em] text-white/82">
              {t("home.footer.newsletter.title", {
                defaultValue: "CV tips",
              })}
            </p>

            <p className="mt-4 text-sm font-medium leading-7 text-white/58">
              {t("home.footer.newsletter.description", {
                defaultValue:
                  "Get practical CV and job matching tips when we launch updates.",
              })}
            </p>

            <form
              noValidate
              onSubmit={handleSubscribe}
              className="mt-4 flex max-w-md overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] shadow-[0_18px_50px_rgba(0,0,0,0.18)] backdrop-blur-xl"
            >
              <input
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setSubmitted(false);
                }}
                type="email"
                placeholder={t("home.footer.newsletter.placeholder", {
                  defaultValue: "Email address",
                })}
                className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm font-medium text-white outline-none placeholder:text-white/34"
              />

              <button
                type="submit"
                className="bg-[#ff5f72] px-4 text-sm font-semibold text-white transition hover:bg-[#d94b5f]"
              >
                {t("home.footer.newsletter.button", {
                  defaultValue: "Join",
                })}
              </button>
            </form>

            {submitted ? (
              <p className="mt-3 text-xs font-semibold text-emerald-300">
                {t("home.footer.newsletter.success", {
                  defaultValue: "Thanks! You are on the list.",
                })}
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-start">
          <p className="text-xs font-medium text-white/36">
            {t("home.footer.copyright", {
              defaultValue: "© 2026 ATS Platform. All rights reserved.",
            })}
          </p>

          <p className="text-xs font-medium text-white/36">
            {t("home.footer.bottomText", {
              defaultValue:
                "CV + Job Description → Match Score → Missing Skills → Better CV",
            })}
          </p>
        </div>
      </div>
    </footer>
  );
}
