"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface FlowingLogoItem {
  name: string;
  image?: string;
  icon?: React.ReactNode;
  category?: string;
}

interface FlowingLogosProps {
  data: FlowingLogoItem[];
  variant?: "wide" | "compact";
  reverse?: boolean;
  pauseOnHover?: boolean;
  className?: string;
  repeat?: number;
}

export function FlowingLogos({
  data,
  variant = "wide",
  reverse = false,
  pauseOnHover = true,
  className,
  repeat = 2,
}: FlowingLogosProps) {
  const isWide = variant === "wide";

  return (
    <div
      className={cn(
        "group flex w-full overflow-hidden [--duration:34s] [--gap:1.25rem]",
        className
      )}
      style={{ gap: "var(--gap)" }}
    >
      {Array.from({ length: repeat }).map((_, copyIndex) => (
        <div
          key={copyIndex}
          aria-hidden={copyIndex > 0}
          className={cn(
            "flex shrink-0 items-center justify-around",
            pauseOnHover && "group-hover:[animation-play-state:paused]"
          )}
          style={{
            gap: "var(--gap)",
            animation: `canopy-x var(--duration) linear infinite ${reverse ? "reverse" : "normal"}`,
          }}
        >
          {data.map((logo, idx) => (
            <div
              key={`${logo.name}-${copyIndex}-${idx}`}
              className={cn(
                "flex shrink-0 items-center gap-3 rounded-2xl border border-[#e6e4de] bg-[#fdfdfc] text-[#141414] shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_10px_26px_-20px_rgba(40,35,25,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#cfcdc8] hover:bg-white",
                isWide ? "px-6 py-4 min-w-[168px]" : "px-4 py-3 min-w-[138px]"
              )}
            >
              {logo.icon ? (
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#f3f1ec] text-[#141414] border border-[#ebe9e4]">
                  {logo.icon}
                </span>
              ) : logo.image ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={logo.image}
                  alt={logo.name}
                  className="h-7 w-7 shrink-0 object-contain grayscale opacity-85 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100"
                />
              ) : null}

              <div className="flex flex-col leading-tight">
                <span
                  className={cn(
                    "font-medium tracking-[-0.015em] text-[#121212] whitespace-nowrap",
                    isWide ? "text-[14.5px]" : "text-[13px]"
                  )}
                >
                  {logo.name}
                </span>
                {logo.category && (
                  <span className="text-[10.5px] text-[#8b8a87] whitespace-nowrap">
                    {logo.category}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
