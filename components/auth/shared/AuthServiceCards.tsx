"use client";

import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { BarIcon, BoltIcon, DocumentIcon } from "@/components/icons/AuthIcons";

const services = [
  {
    titleKey: "auth.services.analyze.title",
    descKey: "auth.services.analyze.desc",
    icon: <BarIcon />,
    iconClass: "bg-[#d94b5f]/15 text-[color:var(--auth-accent)]",
  },
  {
    titleKey: "auth.services.improve.title",
    descKey: "auth.services.improve.desc",
    icon: <BoltIcon />,
    iconClass: "bg-violet-500/15 text-violet-400",
  },
  {
    titleKey: "auth.services.build.title",
    descKey: "auth.services.build.desc",
    icon: <DocumentIcon />,
    iconClass: "bg-amber-500/15 text-amber-500",
  },
];

export function AuthServiceCards() {
  const { t } = useTranslation("app");

  return (
    <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
      {services.map((service) => (
        <ServiceCard
          key={service.titleKey}
          title={t(service.titleKey)}
          desc={t(service.descKey)}
          icon={service.icon}
          iconClass={service.iconClass}
        />
      ))}
    </div>
  );
}

type ServiceCardProps = {
  title: string;
  desc: string;
  icon: ReactNode;
  iconClass: string;
};

function ServiceCard({ title, desc, icon, iconClass }: ServiceCardProps) {
  return (
    <div className="rounded-[16px] border border-[color:var(--auth-border)] bg-[var(--auth-card-strong)] p-4 text-center shadow-xl shadow-[var(--auth-shadow)] transition hover:-translate-y-0.5 hover:border-[#ff7b86]/25">
      <div
        className={`mx-auto grid h-10 w-10 place-items-center rounded-xl ${iconClass}`}
      >
        <div className="scale-90">{icon}</div>
      </div>

      <h3 className="mt-3.5 text-[13px] font-bold text-[color:var(--auth-text)]">
        {title}
      </h3>

      <p className="mt-1.5 text-[11px] leading-5 text-[color:var(--auth-muted)]">
        {desc}
      </p>
    </div>
  );
}
