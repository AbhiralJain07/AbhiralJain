import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ExternalLink, Layers, ChevronRight } from "lucide-react";
import { Github } from "@/components/Icons";
import { Project } from "@/lib/data";
import { getProjectImage, cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  className?: string;
  showCaseStudyLink?: boolean;
  compact?: boolean;
}

export default function ProjectCard({
  project,
  className,
  showCaseStudyLink = true,
  compact = false,
}: ProjectCardProps) {
  const imgSource = getProjectImage(project.image_url);
  const hasLiveDemo =
    project.project_url &&
    project.project_url.trim() !== "" &&
    !project.project_url.includes("github.com") &&
    project.project_url !== "#";

  return (
    <div
      data-cursor="VIEW"
      className={cn(
        "group editorial-card hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between relative",
        compact ? "rounded-[22px] sm:rounded-[24px] min-h-[340px] sm:min-h-[390px]" : "rounded-[26px]",
        className
      )}
    >
      <div
        className={cn(
          "w-full relative bg-[#f3f1ec] overflow-hidden border-b border-[#ebe9e4]",
          compact ? "h-32 sm:h-40" : "h-56"
        )}
      >
        {imgSource ? (
          <Image
            src={imgSource}
            alt={project.title}
            fill
            sizes={compact ? "(max-width: 768px) 90vw, 44vw" : "(max-width: 768px) 100vw, 50vw"}
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#f3f1ec] to-[#e9e6de] p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-[#141414] px-3 py-1 rounded-full bg-white/90 border border-[#e6e4de]">
                {project.category || "Architecture"}
              </span>
              <Layers size={18} className="text-[#787773]" />
            </div>
            <div>
              <div className="text-xs text-[#787773]">System Architecture</div>
              <div className="text-2xl font-display font-medium text-[#121212]">
                {project.title}
              </div>
            </div>
          </div>
        )}

        {project.category && (
          <div className="absolute top-3.5 left-3.5 z-10">
            <span className="text-[11px] font-medium text-[#141414] px-3 py-1 rounded-full bg-[#fbfaf7]/92 backdrop-blur-md border border-[#e6e4de] shadow-sm">
              {project.category}
            </span>
          </div>
        )}

        {project.metrics && (
          <div className="absolute bottom-3 left-3.5 right-3.5 z-10">
            <span className="text-[10.5px] font-medium text-[#141414] px-2.5 py-0.5 rounded-full bg-[#fbfaf7]/92 backdrop-blur-md border border-[#e6e4de] shadow-sm inline-block truncate max-w-full">
              {project.metrics}
            </span>
          </div>
        )}
      </div>

      <div
        className={cn(
          "flex-grow flex flex-col justify-between",
          compact ? "p-4 sm:p-5 space-y-3" : "p-7 space-y-6"
        )}
      >
        <div className={compact ? "space-y-1.5" : "space-y-2.5"}>
          <Link
            href={`/projects/${project.id}`}
            className={cn(
              "font-display font-medium tracking-[-0.03em] leading-tight text-[#121212] hover:opacity-75 transition-opacity block",
              compact ? "text-[19px] sm:text-[21px] line-clamp-2" : "text-[24px] sm:text-[28px]"
            )}
          >
            {project.title}
          </Link>

          <p
            className={cn(
              "text-[#787773] leading-relaxed",
              compact ? "text-[12.5px] line-clamp-2" : "text-[14.5px]"
            )}
          >
            {project.description}
          </p>
        </div>

        <div className={compact ? "space-y-2.5" : "space-y-4"}>
          <div className="flex flex-wrap gap-1.5">
            {(compact ? project.technologies?.slice(0, 3) : project.technologies)?.map((tech) => (
              <span
                key={tech}
                className="text-[10.5px] font-medium text-[#5c5b57] px-2.5 py-0.5 rounded-full bg-[#f3f1ec] border border-[#e8e6e0]"
              >
                {tech}
              </span>
            ))}
            {compact && project.technologies && project.technologies.length > 3 && (
              <span className="text-[10.5px] text-[#8b8a87] px-1 self-center">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>

          <div
            className={cn(
              "border-t border-[#ebe9e4] flex flex-wrap items-center justify-between gap-2.5",
              compact ? "pt-3" : "pt-4 gap-3"
            )}
          >
            <div className="flex items-center gap-2">
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center space-x-1.5 rounded-full border border-[#e4e2dc] hover:bg-[#f3f1ec] bg-white text-[#141414] text-xs font-medium transition-colors",
                    compact ? "px-3 py-1.5" : "px-4 py-2"
                  )}
                >
                  <Github size={12} />
                  <span>GitHub</span>
                  <ArrowUpRight size={11} />
                </a>
              )}

              {hasLiveDemo && (
                <a
                  href={project.project_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center space-x-1.5 rounded-full bg-[#141414] hover:bg-[#262626] text-white text-xs font-medium transition-colors",
                    compact ? "px-3 py-1.5" : "px-4 py-2"
                  )}
                >
                  <ExternalLink size={12} />
                  <span>Live Demo</span>
                </a>
              )}
            </div>

            {showCaseStudyLink && (
              <Link
                href={`/projects/${project.id}`}
                className="text-xs font-medium text-[#141414] hover:opacity-70 flex items-center gap-0.5 transition-opacity"
              >
                <span>Case study</span>
                <ChevronRight size={13} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
