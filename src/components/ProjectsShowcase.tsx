"use client";

import React, { useMemo, useState } from "react";
import CardsRotateSlider from "@/components/ui/cards-rotate-slider";
import SectionHeader from "@/components/SectionHeader";
import CategoryFilter from "@/components/CategoryFilter";
import ProjectCard from "@/components/ProjectCard";
import { PROJECT_CATEGORIES } from "@/lib/constants";
import { filterProjects, type Project } from "@/lib/data";

interface ProjectsShowcaseProps {
  projects: Project[];
  badge?: string;
  resetKeyPrefix?: string;
}

export default function ProjectsShowcase({
  projects,
  badge = "03 / Selected Projects",
  resetKeyPrefix = "proj",
}: ProjectsShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredProjects = useMemo(
    () => filterProjects(projects, selectedCategory),
    [projects, selectedCategory]
  );

  return (
    <CardsRotateSlider
      resetKey={`${resetKeyPrefix}-${selectedCategory}-${filteredProjects.length}`}
      backgroundColor="transparent"
      footerLabel="Scroll to rotate projects"
      cardClassName="w-[300px] sm:w-[330px] md:w-[355px]"
      trackPaddingClassName="pl-[calc(50vw-178px)] pr-[calc(50vw-178px)] max-md:pl-[calc(50vw-165px)] max-md:pr-[calc(50vw-165px)] max-sm:pl-[calc(50vw-150px)] max-sm:pr-[calc(50vw-150px)]"
      rotationAmount={0.9}
      verticalDrift={0.9}
      perspective={1200}
      header={
        <SectionHeader
          badge={badge}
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
  );
}
