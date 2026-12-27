"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Bot,
  Box,
  Brain,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Lock,
  Network,
  Server,
  Sparkles,
  Terminal,
  Workflow,
  Zap,
} from "lucide-react";
import {
  FlowingLogos,
  type FlowingLogoItem,
} from "@/components/ui/logo-cloud-marquee-utils/flowing-logos";
import { TechOrbit3D } from "@/components/ui/tech-orbit-3d";
import { cn } from "@/lib/utils";

export type Logo = FlowingLogoItem;

export interface LogoCloudMarqueeProps {
  badge?: string;
  title?: string;
  italicWord?: string;
  description?: string;
  data?: Logo[];
  secondaryData?: Logo[];
  className?: string;
}

export const PORTFOLIO_TECH_ROW_1: Logo[] = [
  { name: "TypeScript", category: "Language", icon: <FileCode2 size={16} /> },
  { name: "Next.js 14", category: "Full-Stack", icon: <Layers size={16} /> },
  { name: "React", category: "UI Library", icon: <Code2 size={16} /> },
  { name: "Python", category: "AI / Backend", icon: <Terminal size={16} /> },
  { name: "Node.js", category: "Runtime", icon: <Server size={16} /> },
  { name: "Express.js", category: "REST APIs", icon: <Zap size={16} /> },
  { name: "FastAPI", category: "Microservices", icon: <Activity size={16} /> },
  { name: "Flask", category: "ML Serving", icon: <Cpu size={16} /> },
  { name: "Tailwind CSS", category: "Styling", icon: <Sparkles size={16} /> },
  { name: "GSAP & Three.js", category: "Motion / 3D", icon: <Box size={16} /> },
];

export const PORTFOLIO_TECH_ROW_2: Logo[] = [
  { name: "Scikit-learn", category: "ML Modeling", icon: <Brain size={16} /> },
  { name: "Gradient Boosting", category: "Ensembles", icon: <Network size={16} /> },
  { name: "InsightFace", category: "Computer Vision", icon: <Bot size={16} /> },
  { name: "LangChain", category: "AI Systems", icon: <Sparkles size={16} /> },
  { name: "PostgreSQL", category: "Relational DB", icon: <Database size={16} /> },
  { name: "MongoDB", category: "Document DB", icon: <Database size={16} /> },
  { name: "Redis", category: "In-Memory", icon: <Zap size={16} /> },
  { name: "Docker", category: "Containers", icon: <Box size={16} /> },
  { name: "n8n.io", category: "Automation", icon: <Workflow size={16} /> },
  { name: "JWT & RBAC", category: "Security", icon: <Lock size={16} /> },
  { name: "Git / GitHub", category: "Version Control", icon: <GitBranch size={16} /> },
  { name: "Vercel & Render", category: "Cloud Deploy", icon: <Globe size={16} /> },
];

export default function LogoCloudMarquee({
  badge = "04 / Technical Stack",
  title = "Built with technologies that power",
  italicWord = "production.",
  description = "Core languages, machine learning toolchains, decoupled backend services, and cloud infrastructure used across my deployed projects.",
  data = PORTFOLIO_TECH_ROW_1,
  secondaryData = PORTFOLIO_TECH_ROW_2,
  className,
}: LogoCloudMarqueeProps) {
  const words = title.split(" ");

  return (
    <section
      className={cn(
        "relative w-full overflow-hidden py-14 md:py-20 bg-[#fbfaf7]",
        className
      )}
    >
      <div className="mx-auto max-w-[1272px] px-6 md:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 text-center lg:text-left space-y-4">
            {badge && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="flex justify-center lg:justify-start"
              >
                <span className="inline-flex items-center rounded-full border border-[#e6e4de] bg-white px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#787773]">
                  {badge}
                </span>
              </motion.div>
            )}

            <h2 className="relative z-10 font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-[#121212] sm:text-5xl md:text-[54px]">
              {words.map((word, index) => (
                <motion.span
                  key={`${word}-${index}`}
                  initial={{ opacity: 0, filter: "blur(6px)", y: 12 }}
                  whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.42,
                    delay: index * 0.05,
                    ease: "easeOut",
                  }}
                  className="mr-[0.26em] inline-block"
                >
                  {word}
                </motion.span>
              ))}
              {italicWord && (
                <motion.span
                  initial={{ opacity: 0, filter: "blur(6px)", y: 12 }}
                  whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.48,
                    delay: words.length * 0.05,
                    ease: "easeOut",
                  }}
                  className="inline-block italic font-normal"
                >
                  {italicWord}
                </motion.span>
              )}
            </h2>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="relative z-10 max-w-xl mx-auto lg:mx-0 text-[15px] leading-relaxed text-[#787773] md:text-[16px]"
            >
              {description}
            </motion.p>

            <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-[12px] text-[#5c5b57]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#141414]" />
                {data.length + (secondaryData?.length ?? 0)} Core Technologies
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#141414]/40" />
                Move cursor over 3D sphere
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#141414]/25" />
                Hover logos to pause
              </span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <TechOrbit3D className="h-[270px] w-full max-w-[360px] sm:h-[300px]" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="relative mt-8 md:mt-10 space-y-4"
        >
          {/* Warm cream edge masks (Tailwind 3 compatible) */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 sm:w-28 md:w-36 bg-gradient-to-r from-[#fbfaf7] via-[#fbfaf7]/80 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 sm:w-28 md:w-36 bg-gradient-to-l from-[#fbfaf7] via-[#fbfaf7]/80 to-transparent" />

          <FlowingLogos
            data={data}
            variant="wide"
            className="[--duration:34s] [--gap:1.1rem]"
          />

          {secondaryData && secondaryData.length > 0 && (
            <FlowingLogos
              data={secondaryData}
              variant="wide"
              reverse
              className="[--duration:40s] [--gap:1.1rem]"
            />
          )}
        </motion.div>
      </div>
    </section>
  );
}
