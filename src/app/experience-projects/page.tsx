"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import MetricsGrid from "@/components/MetricsGrid";
import CategoryFilter from "@/components/CategoryFilter";
import ExperienceCard from "@/components/ExperienceCard";
import ProjectCard from "@/components/ProjectCard";
import CardsRotateSlider from "@/components/ui/cards-rotate-slider";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getProjects, getExperiences, Project, Experience } from "@/lib/data";
import { PROJECT_CATEGORIES } from "@/lib/constants";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ExperienceProjectsPage() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function loadData() {
      const [exps, projs] = await Promise.all([getExperiences(), getProjects()]);
      setExperiences(exps);
      setProjects(projs);
    }
    loadData();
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

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter(
          (p) =>
            p.category === selectedCategory ||
            p.technologies?.some((t) =>
              t.toLowerCase().includes(selectedCategory.toLowerCase())
            )
        );

  return (
    <main className="min-h-screen bg-[#fbfaf7] text-[#121212] pt-32 md:pt-40 pb-24">
      <section ref={headerRef} className="max-w-[1272px] mx-auto px-6 md:px-14 mb-20">
        <SectionHeader
          className="page-header-anim"
          badge="01 / Journey & Works"
          title={
            <h1 className="text-5xl sm:text-6xl md:text-[76px] font-display font-medium leading-[0.94] tracking-[-0.045em] text-[#121212]">
              Experience &amp;{" "}
              <span className="italic font-normal block">featured projects.</span>
            </h1>
          }
          subtitle="A comprehensive look at my roles at EvolVIT, WeWin, and DataTrack, paired with production-grade systems built with sub-200ms inference and full-stack rigor."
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
        className="w-full border-t border-[#e8e6e0] bg-[#fbfaf7]"
      >
        <CardsRotateSlider
          resetKey={`exp-page-${experiences.length}`}
          footerLabel="Scroll to rotate experience"
          cardClassName="w-[310px] sm:w-[340px] md:w-[365px]"
          trackPaddingClassName="pl-[calc(50vw-182px)] pr-[calc(50vw-182px)] max-md:pl-[calc(50vw-170px)] max-md:pr-[calc(50vw-170px)] max-sm:pl-[calc(50vw-155px)] max-sm:pr-[calc(50vw-155px)]"
          rotationAmount={0.9}
          verticalDrift={0.85}
          perspective={1200}
          header={
            <SectionHeader
              badge="Career & Leadership"
              title={
                <h2 className="text-3xl sm:text-4xl md:text-[46px] font-display font-medium leading-[1.02] tracking-[-0.035em] text-[#121212]">
                  Work <span className="italic font-normal">experience.</span>
                </h2>
              }
              subtitle="Direct industry internships, software engineering responsibilities, and leadership roles."
            />
          }
          items={experiences.map((exp, idx) => (
            <ExperienceCard
              key={exp.id}
              experience={exp}
              index={idx}
              totalCount={experiences.length}
              compact
            />
          ))}
        />
      </section>

      <section
        id="projects-section"
        className="w-full border-t border-[#e8e6e0] bg-[#fbfaf7]"
      >
        <CardsRotateSlider
          resetKey={`proj-page-${selectedCategory}-${filteredProjects.length}`}
          footerLabel="Scroll to rotate projects"
          cardClassName="w-[300px] sm:w-[330px] md:w-[355px]"
          trackPaddingClassName="pl-[calc(50vw-178px)] pr-[calc(50vw-178px)] max-md:pl-[calc(50vw-165px)] max-md:pr-[calc(50vw-165px)] max-sm:pl-[calc(50vw-150px)] max-sm:pr-[calc(50vw-150px)]"
          rotationAmount={0.9}
          verticalDrift={0.9}
          perspective={1200}
          header={
            <SectionHeader
              badge="Production Implementations"
              title={
                <h2 className="text-3xl sm:text-4xl md:text-[46px] font-display font-medium leading-[1.02] tracking-[-0.035em] text-[#121212]">
                  Featured <span className="italic font-normal">projects.</span>
                </h2>
              }
              actions={
                <CategoryFilter
                  categories={PROJECT_CATEGORIES as unknown as string[]}
                  selected={selectedCategory}
                  onSelect={setSelectedCategory}
                />
              }
            />
          }
          items={filteredProjects.map((proj) => (
            <ProjectCard key={proj.id} project={proj} compact />
          ))}
        />
      </section>

      <section className="max-w-[1272px] mx-auto px-6 md:px-14 pt-14 border-t border-[#e8e6e0] flex flex-col sm:flex-row items-center justify-between gap-6">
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
