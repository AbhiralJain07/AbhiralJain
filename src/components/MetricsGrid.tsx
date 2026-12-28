import React from "react";
import { Briefcase, FolderGit2, GraduationCap, Workflow, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface MetricItem {
  id?: string;
  icon?: LucideIcon;
  value: string;
  label: string;
}

export const DEFAULT_METRICS: MetricItem[] = [
  { id: "internships", icon: Briefcase, value: "2", label: "Software Internships" },
  { id: "projects", icon: FolderGit2, value: "3", label: "Featured Projects" },
  { id: "apis", icon: Workflow, value: "5+", label: "APIs Automated with n8n" },
  { id: "grad", icon: GraduationCap, value: "2028", label: "B.Tech CSE (AI & ML)" },
];

interface MetricsGridProps {
  metrics?: MetricItem[];
  className?: string;
  cardClassName?: string;
  variant?: "cards" | "compact";
}

export default function MetricsGrid({
  metrics = DEFAULT_METRICS,
  className,
  cardClassName,
  variant = "cards",
}: MetricsGridProps) {
  if (variant === "compact") {
    return (
      <div className={cn("grid grid-cols-2 sm:grid-cols-4 gap-3", className)}>
        {metrics.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id || idx}
              className={cn("editorial-card p-4 rounded-2xl", cardClassName)}
            >
              {Icon && <Icon className="text-[#141414] mb-2" size={16} />}
              <div className="text-2xl font-display font-medium tracking-[-0.03em] text-[#121212]">
                {item.value}
              </div>
              <div className="text-[11px] text-[#787773] leading-snug mt-0.5">
                {item.label}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className={cn("grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5", className)}>
      {metrics.map((item, idx) => {
        const Icon = item.icon;
        return (
          <div
            key={item.id || idx}
            className={cn(
              "editorial-card p-6 rounded-[22px] hover:-translate-y-0.5 transition-transform duration-300",
              cardClassName
            )}
          >
            {Icon && (
              <div className="w-9 h-9 rounded-xl bg-[#f3f1ec] border border-[#e6e4de] flex items-center justify-center text-[#141414] mb-4">
                <Icon size={18} />
              </div>
            )}
            <div className="text-4xl font-display font-medium tracking-[-0.035em] text-[#121212] mb-1">
              {item.value}
            </div>
            <div className="text-xs text-[#787773]">{item.label}</div>
          </div>
        );
      })}
    </div>
  );
}
