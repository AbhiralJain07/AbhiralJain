import React from "react";
import { Calendar, MapPin, Building2 } from "lucide-react";
import { Experience } from "@/lib/data";
import { cn } from "@/lib/utils";

interface ExperienceCardProps {
  experience: Experience;
  index?: number;
  totalCount?: number;
  className?: string;
  compact?: boolean;
}

export default function ExperienceCard({
  experience,
  index,
  totalCount,
  className,
  compact = false,
}: ExperienceCardProps) {
  return (
    <div
      className={cn(
        "editorial-card rounded-[24px] hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden",
        compact ? "p-5 min-h-[360px] flex flex-col justify-between" : "p-5 sm:p-8 md:p-10 rounded-[24px] sm:rounded-[26px]",
        className
      )}
    >
      <div className={compact ? "space-y-3" : undefined}>
        <div
          className={cn(
            "flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3",
            compact ? "mb-1" : "mb-6 gap-6"
          )}
        >
          <div className={compact ? "space-y-2" : "space-y-3"}>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10.5px] font-medium text-[#141414] px-2.5 py-0.5 rounded-full bg-[#f3f1ec] border border-[#e6e4de]">
                {experience.type}
              </span>
              <span className="flex items-center gap-1 text-[11px] text-[#787773]">
                <Calendar size={11} />
                {experience.period}
              </span>
              {!compact && experience.location && (
                <span className="flex items-center gap-1.5 text-xs text-[#8b8a87]">
                  <MapPin size={12} />
                  {experience.location}
                </span>
              )}
            </div>

            <h3
              className={cn(
                "font-display font-medium tracking-[-0.03em] text-[#121212] leading-[1.08]",
                compact ? "text-[21px] sm:text-[23px]" : "text-2xl sm:text-3xl md:text-[34px]"
              )}
            >
              {experience.role}
            </h3>

            <div
              className={cn(
                "flex items-center gap-1.5 font-medium text-[#4a4946]",
                compact ? "text-[12.5px]" : "text-[15px] gap-2"
              )}
            >
              <Building2 size={compact ? 13 : 15} className="text-[#787773] shrink-0" />
              <span className={compact ? "line-clamp-1" : undefined}>{experience.organization}</span>
            </div>
          </div>

          {typeof index === "number" && totalCount && (
            <div className="text-[11px] font-medium text-[#8b8a87] hidden lg:block tabular-nums shrink-0">
              0{index + 1} / 0{totalCount}
            </div>
          )}
        </div>

        <p
          className={cn(
            "text-[#555450] leading-relaxed",
            compact ? "text-[12.5px] line-clamp-3" : "text-[15px] mb-6"
          )}
        >
          {experience.description}
        </p>

        {experience.highlights && experience.highlights.length > 0 && (
          <div
            className={cn(
              "border-l-2 border-[#d9d7d2] pl-3.5 py-0.5",
              compact ? "space-y-1.5" : "space-y-2.5 mb-8 pl-5 py-1"
            )}
          >
            {(compact ? experience.highlights.slice(0, 2) : experience.highlights).map(
              (highlight, hIdx) => (
                <div
                  key={hIdx}
                  className={cn(
                    "flex items-start space-x-2 text-[#5c5b57] leading-relaxed",
                    compact ? "text-[12px]" : "text-[14px] space-x-2.5"
                  )}
                >
                  <span className="text-[#141414] mt-0.5 font-semibold">•</span>
                  <span className={compact ? "line-clamp-2" : undefined}>{highlight}</span>
                </div>
              )
            )}
          </div>
        )}
      </div>

      {experience.technologies && experience.technologies.length > 0 && (
        <div
          className={cn(
            "flex flex-wrap items-center gap-1.5 border-t border-[#ebe9e4]",
            compact ? "pt-3 mt-4" : "pt-5 gap-2"
          )}
        >
          {!compact && (
            <span className="text-[11px] font-medium text-[#8b8a87] uppercase tracking-wider mr-1">
              Skills:
            </span>
          )}
          {(compact ? experience.technologies.slice(0, 4) : experience.technologies).map(
            (tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 rounded-full bg-[#f3f1ec] border border-[#e8e6e0] text-[10.5px] font-medium text-[#4a4946]"
              >
                {tech}
              </span>
            )
          )}
          {compact && experience.technologies.length > 4 && (
            <span className="text-[10.5px] text-[#8b8a87] px-1">
              +{experience.technologies.length - 4}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
