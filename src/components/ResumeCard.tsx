"use client";

import React from "react";
import { CheckCircle2, Download, ExternalLink, FileText } from "lucide-react";
import { Tilt3DCard } from "@/components/ui/tech-orbit-3d";
import { RESUME_HIGHLIGHTS, SITE_CONFIG, type ResumeHighlight } from "@/lib/site-config";
import { cn } from "@/lib/utils";

interface ResumeCardProps {
  highlights?: ResumeHighlight[];
  className?: string;
}

export default function ResumeCard({
  highlights = RESUME_HIGHLIGHTS,
  className,
}: ResumeCardProps) {
  const { name, email, location, github, linkedin, resume } = SITE_CONFIG;

  return (
    <div
      className={cn(
        "resume-card-anim editorial-card rounded-[24px] sm:rounded-[32px] p-5 sm:p-8 md:p-14 relative overflow-hidden",
        className
      )}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-7 space-y-6 sm:space-y-7">
          <div className="flex items-center space-x-3.5">
            <div className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-2xl bg-[#f3f1ec] border border-[#e6e4de] flex items-center justify-center text-[#141414]">
              <FileText size={22} />
            </div>
            <div className="min-w-0">
              <h3 className="text-2xl sm:text-3xl font-display font-medium text-[#121212] leading-tight">
                {name} — Resume
              </h3>
              <p className="text-xs text-[#787773]">{resume.editionLabel}</p>
            </div>
          </div>

          <div className="space-y-3 sm:space-y-3.5 bg-[#f7f5f0] p-4 sm:p-6 rounded-2xl border border-[#ebe9e4]">
            {highlights.map((item) => (
              <div key={item.label} className="flex items-start space-x-3">
                <CheckCircle2
                  size={17}
                  className="text-[#141414] mt-0.5 flex-shrink-0"
                />
                <div className="text-[13px] sm:text-sm text-[#4a4946] break-words">
                  <span className="font-medium text-[#121212]">
                    {item.label}:
                  </span>{" "}
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
            <a
              href={resume.path}
              download={resume.filename}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-5 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#141414] hover:bg-[#262626] text-white font-medium text-xs sm:text-sm shadow-[0_10px_24px_-12px_rgba(0,0,0,0.45)] transition-colors"
            >
              <Download size={15} />
              <span>Download Official PDF</span>
            </a>

            <a
              href={resume.path}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full border border-[#e4e2dc] hover:bg-[#f3f1ec] bg-white text-[#141414] text-xs sm:text-sm font-medium transition-colors"
            >
              <span>Open in new tab</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <Tilt3DCard maxTilt={6} className="rounded-[24px]">
            <div className="rounded-[24px] border border-[#e6e4de] bg-[#fbfaf7] p-4 sm:p-6 space-y-4 sm:space-y-5 shadow-[0_18px_36px_-24px_rgba(40,35,25,0.2)]">
              <div className="flex items-center justify-between gap-2 border-b border-[#ebe9e4] pb-3.5">
                <div className="flex items-center space-x-1.5 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#d9d6cf]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#d9d6cf]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#d9d6cf]" />
                </div>
                <span className="text-[11px] text-[#8b8a87] font-medium truncate">
                  {resume.filename}
                </span>
              </div>

              <div className="space-y-3 sm:space-y-3.5 text-xs bg-white p-4 sm:p-5 rounded-2xl border border-[#ebe9e4]">
                <div className="text-[#121212] font-display font-medium text-xl sm:text-2xl leading-none">
                  {name}
                </div>
                <div className="text-[#5c5b57] text-[11px] sm:text-[11.5px] break-words">
                  {email} • {github.shortUrl}
                </div>
                <div className="text-[11px] text-[#8b8a87] break-words">
                  {location} • {linkedin.shortUrl}
                </div>
                <hr className="border-[#ebe9e4]" />
                <div className="space-y-1">
                  <div className="text-[#141414] font-medium uppercase text-[10px] tracking-[0.12em]">
                    Summary
                  </div>
                  <div className="text-[12px] text-[#5c5b57] leading-relaxed">
                    {resume.summary}
                  </div>
                </div>
              </div>

              <a
                href={resume.path}
                download={resume.filename}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-full bg-[#f3f1ec] hover:bg-[#141414] hover:text-white text-[#141414] border border-[#e6e4de] text-xs font-medium flex items-center justify-center gap-2 transition-colors"
              >
                <Download size={14} />
                <span>Download PDF</span>
              </a>
            </div>
          </Tilt3DCard>
        </div>
      </div>
    </div>
  );
}
