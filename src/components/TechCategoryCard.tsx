import React from "react";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TechCategory {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

interface TechCategoryCardProps {
  category: TechCategory;
  className?: string;
}

export default function TechCategoryCard({
  category,
  className,
}: TechCategoryCardProps) {
  const Icon = category.icon;

  return (
    <div
      className={cn(
        "editorial-card p-7 rounded-[24px] hover:-translate-y-0.5 transition-all duration-300 relative group flex flex-col justify-between",
        className
      )}
    >
      <div>
        <div className="flex items-center space-x-3 mb-5">
          <div className="p-2.5 rounded-xl bg-[#f3f1ec] border border-[#e6e4de] text-[#141414] group-hover:bg-[#141414] group-hover:text-white transition-colors duration-300">
            <Icon size={18} />
          </div>
          <h3 className="font-display font-medium text-2xl tracking-[-0.025em] text-[#121212]">
            {category.title}
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {category.skills.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1.5 rounded-full border border-[#e8e6e0] bg-[#f8f7f3] text-xs font-medium text-[#4a4946]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
