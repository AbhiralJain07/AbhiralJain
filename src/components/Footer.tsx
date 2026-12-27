"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Clock, Copy, Mail, Phone } from "lucide-react";
import {
  ProcessStepper,
  type ProcessStep,
} from "@/components/ui/process-stepper-line-art";
import { getExperiences, getProfile, getProjects } from "@/lib/data";

const INDEX_LINKS = [
  { label: "Home", href: "/#top" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Resume", href: "/#resume" },
  { label: "Contact", href: "/#contact" },
];

const PLATFORM_LINKS = [
  {
    label: "LinkedIn",
    meta: "in/jainabhiral",
    href: "https://www.linkedin.com/in/jainabhiral/",
    external: true,
  },
  {
    label: "GitHub",
    meta: "@AbhiralJain07",
    href: "https://github.com/AbhiralJain07",
    external: true,
  },
  {
    label: "Resume",
    meta: "Abhiral_Jain_Resume.pdf",
    href: "/Abhiral_Jain_Resume.pdf",
    external: true,
  },
];

const EMAIL = "jainabhiral7@gmail.com";
const PHONE_DISPLAY = "+91 9109928655";
const PHONE_HREF = "tel:+919109928655";

const PROJECT_ORDER = ["atithi", "itsm", "crashrisk"];

const shortProjectName = (title: string) => title.split("—")[0].trim();

const shortOrgName = (org: string) => {
  if (org.toLowerCase().includes("wewin")) return "WeWin Engineering";
  return org;
};

export default function Footer() {
  const [availability, setAvailability] = useState("Available for work");
  const [istTime, setIstTime] = useState("");
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  useEffect(() => {
    const profile = getProfile();
    setAvailability(
      profile.availability_status ? "Available for work" : "In build mode"
    );

    const updateTime = () => {
      setIstTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date())
      );
    };
    updateTime();
    const id = window.setInterval(updateTime, 15000);
    return () => window.clearInterval(id);
  }, []);

  const copyValue = (field: "email" | "phone", value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2000);
  };

  const experiences = useMemo(() => getExperiences(), []);
  const orderedProjects = useMemo(() => {
    const all = getProjects();
    return [...all].sort((a, b) => {
      const ia = PROJECT_ORDER.indexOf(a.image_url.toLowerCase());
      const ib = PROJECT_ORDER.indexOf(b.image_url.toLowerCase());
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
  }, []);

  const steps: ProcessStep[] = [
    {
      title: "Index",
      description: "Jump straight to any section of the portfolio.",
      artLabels: ["Home", "About", "Contact"],
      content: (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-[14px]">
          {INDEX_LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group inline-flex items-center gap-1.5 text-foreground/80 transition-colors hover:text-foreground"
              >
                <span className="h-px w-2 bg-border transition-all group-hover:w-3 group-hover:bg-foreground" />
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      ),
    },
    {
      title: "Platforms",
      description: "Profiles, open-source code, and the latest CV.",
      artLabels: ["LinkedIn", "GitHub", "Resume"],
      content: (
        <ul className="space-y-2">
          {PLATFORM_LINKS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="group flex items-center justify-between rounded-xl bg-background/80 px-3.5 py-2.5 text-[14px] ring-1 ring-inset ring-border transition-colors hover:bg-background hover:ring-muted-foreground/60"
              >
                <div>
                  <div className="font-medium leading-tight text-foreground">
                    {item.label}
                  </div>
                  <div
                    className="text-[11px] text-muted-foreground"
                    style={{ fontFamily: '"DM Mono",ui-monospace,monospace' }}
                  >
                    {item.meta}
                  </div>
                </div>
                <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
              </a>
            </li>
          ))}
        </ul>
      ),
    },
    {
      title: "Experience",
      description: "Research leadership and software engineering internships.",
      artLabels: ["EvolVIT", "WeWin", "DataTrack"],
      content: (
        <ul className="space-y-2">
          {experiences.map((exp) => (
            <li key={exp.id}>
              <Link
                href="/#experience"
                className="group block rounded-xl bg-background/80 px-3.5 py-2.5 ring-1 ring-inset ring-border transition-colors hover:bg-background hover:ring-muted-foreground/60"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[14px] font-medium leading-tight text-foreground">
                    {shortOrgName(exp.organization)}
                  </span>
                  <span
                    className="whitespace-nowrap text-[10px] text-muted-foreground"
                    style={{ fontFamily: '"DM Mono",ui-monospace,monospace' }}
                  >
                    {exp.period}
                  </span>
                </div>
                <div className="mt-0.5 text-[12px] text-foreground/75">
                  {exp.role}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ),
    },
    {
      title: "Projects",
      description: "Selected full-stack and machine learning systems.",
      artLabels: ["Atithi", "ITSM", "CrashRisk"],
      content: (
        <ul className="space-y-2">
          {orderedProjects.map((project) => {
            const name = shortProjectName(project.title);
            const subtitle =
              project.title.split("—")[1]?.trim() || project.category || "";
            return (
              <li key={project.id}>
                <a
                  href={project.project_url || project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl bg-background/80 px-3.5 py-2.5 ring-1 ring-inset ring-border transition-colors hover:bg-background hover:ring-muted-foreground/60"
                >
                  <div className="min-w-0">
                    <div className="text-[14px] font-medium leading-tight text-foreground">
                      {name}
                    </div>
                    <div className="truncate text-[12px] text-muted-foreground">
                      {subtitle}
                    </div>
                  </div>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                </a>
              </li>
            );
          })}
        </ul>
      ),
    },
    {
      title: "Say hello",
      description: "Direct contact details and local time in Bhopal, India.",
      artLabels: ["Email", "Time", "Phone"],
      content: (
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 rounded-xl bg-background/80 px-3.5 py-2.5 ring-1 ring-inset ring-border">
            <a
              href={`mailto:${EMAIL}`}
              className="flex min-w-0 items-center gap-2.5 text-[13.5px] font-medium text-foreground transition-opacity hover:opacity-75"
            >
              <Mail className="size-4 shrink-0 text-muted-foreground" />
              <span className="truncate">{EMAIL}</span>
            </a>
            <button
              type="button"
              onClick={() => copyValue("email", EMAIL)}
              aria-label="Copy email address"
              className="grid size-7 shrink-0 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {copiedField === "email" ? (
                <Check className="size-3.5 text-emerald-600" />
              ) : (
                <Copy className="size-3.5" />
              )}
            </button>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-xl bg-background/80 px-3.5 py-2.5 ring-1 ring-inset ring-border">
            <a
              href={PHONE_HREF}
              className="flex items-center gap-2.5 text-[13.5px] font-medium text-foreground transition-opacity hover:opacity-75"
            >
              <Phone className="size-4 shrink-0 text-muted-foreground" />
              <span>{PHONE_DISPLAY}</span>
            </a>
            <button
              type="button"
              onClick={() => copyValue("phone", PHONE_DISPLAY)}
              aria-label="Copy phone number"
              className="grid size-7 shrink-0 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {copiedField === "phone" ? (
                <Check className="size-3.5 text-emerald-600" />
              ) : (
                <Copy className="size-3.5" />
              )}
            </button>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-xl bg-background/80 px-3.5 py-2.5 text-[12.5px] ring-1 ring-inset ring-border">
            <span
              className="flex items-center gap-2 text-foreground"
              style={{ fontFamily: '"DM Mono",ui-monospace,monospace' }}
            >
              <Clock className="size-3.5 text-muted-foreground" />
              <span>{istTime ? `${istTime} IST` : "IST (UTC+05:30)"}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              <span>{availability}</span>
            </span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <footer className="w-full border-t border-[#e8e6e0] bg-[#fbfaf7]">
      <ProcessStepper
        heading="Abhiral Jain"
        headingMuted="— index, work & contact"
        steps={steps}
        stepLength={60}
        drawSpeed={1}
      />

      <div className="w-full border-t border-[#ebe9e4] py-6 px-6 md:px-14 text-[12px] text-[#8b8a87]">
        <div className="max-w-[1272px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>© {new Date().getFullYear()} Abhiral Jain. All rights reserved.</div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span>Sub-200ms Latency</span>
            <span aria-hidden="true">•</span>
            <span>DPDP Act Compliant</span>
            <span aria-hidden="true">•</span>
            <a
              href="/Abhiral_Jain_Resume.pdf"
              download="Abhiral_Jain_Resume.pdf"
              className="text-[#141414] hover:opacity-70 transition-opacity font-medium"
            >
              Resume.pdf
            </a>
            <span aria-hidden="true">•</span>
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new CustomEvent("toggle-terminal"))
              }
              className="hover:text-[#141414] transition-colors"
            >
              CLI (`)
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
