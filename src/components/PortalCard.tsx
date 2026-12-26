import React from "react";
import Link from "next/link";
import { ArrowUpRight, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface PortalCardProps {
  href: string;
  icon: LucideIcon;
  pageNumber: string;
  title: string;
  description: string;
  actionText: string;
  className?: string;
}

export default function PortalCard({
  href,
  icon: Icon,
  pageNumber,
  title,
  description,
  actionText,
  className,
}: PortalCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "portal-card group editorial-card p-8 rounded-[24px] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden flex flex-col justify-between min-h-[300px]",
        className
      )}
    >
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div className="w-11 h-11 rounded-2xl bg-[#f3f1ec] border border-[#e6e4de] flex items-center justify-center text-[#141414] group-hover:bg-[#141414] group-hover:text-[#fbfaf7] transition-colors duration-300">
            <Icon size={20} />
          </div>
          <span className="text-[11px] font-medium text-[#8b8a87] tracking-wider">
            {pageNumber}
          </span>
        </div>

        <h3 className="text-3xl font-display font-medium tracking-[-0.03em] text-[#121212]">
          {title}
        </h3>

        <p className="text-[14.5px] text-[#787773] leading-relaxed">
          {description}
        </p>
      </div>

      <div className="pt-6 mt-6 border-t border-[#ebe9e4] flex items-center justify-between text-[13px] font-medium text-[#141414]">
        <span>{actionText}</span>
        <ArrowUpRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </div>
    </Link>
  );
}
