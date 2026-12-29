import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  badge: string;
  title: string | React.ReactNode;
  subtitle?: string | React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
  badgeClassName?: string;
}

export default function SectionHeader({
  badge,
  title,
  subtitle,
  actions,
  className,
  badgeClassName,
}: SectionHeaderProps) {
  return (
    <div className={cn("space-y-3 sm:space-y-4", className)}>
      <div className="flex items-center space-x-3">
        <div className="w-7 h-[1.5px] bg-[#d9d7d2] rounded-full" />
        <span
          className={cn(
            "text-[11px] sm:text-[12px] tracking-[0.06em] uppercase text-[#787773] font-medium font-sans",
            badgeClassName
          )}
        >
          {badge}
        </span>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-6">
        <div className="space-y-2.5 sm:space-y-3 max-w-3xl">
          {typeof title === "string" ? (
            <h2 className="text-3xl sm:text-5xl md:text-[54px] font-display font-medium leading-[1.02] tracking-[-0.035em] text-[#121212]">
              {title}
            </h2>
          ) : (
            title
          )}

          {subtitle && (
            <div className="text-[#787773] font-normal text-[15px] md:text-[17px] leading-relaxed tracking-[-0.01em]">
              {subtitle}
            </div>
          )}
        </div>

        {actions && (
          <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}
