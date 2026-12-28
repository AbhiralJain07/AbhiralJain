"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from "lucide-react";
import {
  ProcessStepper,
  type ProcessStep,
} from "@/components/ui/process-stepper-line-art";
import { getProfile } from "@/lib/data";
import {
  FOOTER_INDEX_LINKS,
  PLATFORM_LINKS,
  SITE_CONFIG,
} from "@/lib/site-config";

export default function Footer() {
  const {
    email: EMAIL,
    phoneDisplay: PHONE_DISPLAY,
    phoneHref: PHONE_HREF,
    shortLocation,
    availability: availabilityCopy,
    name,
  } = SITE_CONFIG;
  const [availability, setAvailability] = useState<string>(availabilityCopy.open);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  useEffect(() => {
    const profile = getProfile();
    setAvailability(
      profile.availability_status ? availabilityCopy.open : availabilityCopy.busy
    );
  }, [availabilityCopy.open, availabilityCopy.busy]);

  const copyValue = (field: "email" | "phone", value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2000);
  };

  const steps: ProcessStep[] = [
    {
      title: "Index",
      description: "Jump straight to any section of the portfolio.",
      artLabels: ["Home", "About", "Contact"],
      content: (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-[14px]">
          {FOOTER_INDEX_LINKS.map((item) => (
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
      title: "Profiles",
      description: "Code repositories, LinkedIn profile, and latest resume PDF.",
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
      title: "Contact",
      description: "Direct email, phone, and current availability.",
      artLabels: ["Email", "Status", "Phone"],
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
            <span className="flex items-center gap-2 text-foreground">
              <MapPin className="size-3.5 text-muted-foreground" />
              <span>{shortLocation}</span>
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
    <footer className="w-full border-t border-[#e8e6e0] bg-transparent">
      <ProcessStepper
        heading={name}
        headingMuted="— index, profiles & contact"
        steps={steps}
        stepLength={60}
        drawSpeed={1}
      />

      <div className="w-full border-t border-[#ebe9e4] py-6 px-6 md:px-14 text-[12px] text-[#8b8a87]">
        <div className="max-w-[1272px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>© {new Date().getFullYear()} {name}</div>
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
    </footer>
  );
}
