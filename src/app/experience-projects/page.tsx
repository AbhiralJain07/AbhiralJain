"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "@/components/SectionHeader";
import MetricsGrid from "@/components/MetricsGrid";
import DepthExperience from "@/components/DepthExperience";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import {
  getExperiences,
  getProjects,
  type Experience,
  type Project,
} from "@/lib/data";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ExperienceProjectsPage() {
  const [experiences, setExperiences] = useState<Experience[]>(() =>
    getExperiences()
  );
  const [projects, setProjects] = useState<Project[]>([]);

  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setExperiences(getExperiences());
    setProjects(getProjects());
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".page-header-anim",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.1 }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="min-h-screen bg-transparent text-[#121212] pt-32 md:pt-40 pb-24">
      <section ref={headerRef} className="max-w-[1272px] mx-auto px-5 sm:px-6 md:px-14 mb-14 sm:mb-20">
        <SectionHeader
          className="page-header-anim"
          badge="01 / Journey & Works"
          title={
            <h1 className="text-[40px] sm:text-6xl md:text-[76px] font-display font-medium leading-[0.94] tracking-[-0.045em] text-[#121212]">
              Experience &amp;{" "}
              <span className="italic font-normal block">featured projects.</span>
            </h1>
          }
          subtitle="An overview of my roles at EvolVIT, WeWin Engineering, and DataTrack, paired with full-stack and applied machine learning projects."
          actions={
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#experience-section"
                className="px-5 py-2.5 rounded-full border border-[#e4e2dc] hover:bg-[#f3f1ec] bg-white text-[#141414] text-[13px] font-medium transition-colors"
              >
                ↓ Experience
              </a>
              <a
                href="#projects-section"
                className="px-5 py-2.5 rounded-full bg-[#141414] hover:bg-[#262626] text-white text-[13px] font-medium transition-colors"
              >
                ↓ Projects
              </a>
            </div>
          }
        />

        <div className="mt-14 page-header-anim">
          <MetricsGrid />
        </div>
      </section>

      <section
        id="experience-section"
        className="w-full border-t border-[#e8e6e0] bg-transparent pt-16 md:pt-20"
      >
        <div className="max-w-[1272px] mx-auto px-5 sm:px-6 md:px-14 pb-4 md:pb-8">
          <SectionHeader
            badge="Career & Leadership"
            title={
              <h2 className="text-3xl sm:text-4xl md:text-[46px] font-display font-medium leading-[1.02] tracking-[-0.035em] text-[#121212]">
                Work <span className="italic font-normal">experience.</span>
              </h2>
            }
            subtitle="Direct industry internships, software engineering responsibilities, and leadership roles."
          />
        </div>
        <DepthExperience items={experiences} />
      </section>

      <section
        id="projects-section"
        className="w-full border-t border-[#e8e6e0] bg-transparent"
      >
        <ProjectsShowcase
          projects={projects}
          badge="Selected Projects"
          resetKeyPrefix="proj-page"
        />
      </section>

      <section className="max-w-[1272px] mx-auto px-5 sm:px-6 md:px-14 pt-14 border-t border-[#e8e6e0] flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <div className="text-2xl font-display font-medium text-[#121212]">
            Want to inspect the tech stack &amp; resume?
          </div>
          <p className="text-sm text-[#787773]">
            Explore categorized technologies and download the official PDF.
          </p>
        </div>

        <Link
          href="/tech-stack-resume"
          className="px-6 py-3 rounded-full bg-[#141414] hover:bg-[#262626] text-white font-medium text-sm transition-colors inline-flex items-center gap-2"
        >
          <span>Tech Stack &amp; Resume</span>
          <ArrowRight size={14} />
        </Link>
      </section>
    </main>
  );
}
