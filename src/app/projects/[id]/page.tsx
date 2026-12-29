"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ExternalLink,
  Code,
  ArrowUpRight,
  Layers,
  Shield,
  Activity,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
} from "lucide-react";
import { Github } from "@/components/Icons";
import gsap from "gsap";
import { getProjectById, Project } from "@/lib/data";
import { getProjectImage } from "@/lib/utils";
import CrashRiskSimulator from "@/components/CrashRiskSimulator";

export default function ProjectDetail() {
  const params = useParams();
  const id = params.id as string;

  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const found = getProjectById(id);
    setProject(found || null);
    setLoading(false);
  }, [id]);

  useEffect(() => {
    if (project) {
      gsap.fromTo(
        ".reveal-item",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.07 }
      );
    }
  }, [project]);

  if (loading) {
    return (
      <div className="min-h-screen bg-transparent flex flex-col justify-center items-center text-sm text-[#787773]">
        Loading case study…
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-transparent flex flex-col justify-center items-center px-6 text-center">
        <h1 className="text-4xl font-display font-medium mb-3 text-[#121212]">Project not found</h1>
        <p className="text-sm text-[#787773] mb-8 max-w-sm">
          The project you are looking for does not exist or has been relocated.
        </p>
        <Link
          href="/experience-projects"
          className="px-6 py-3 rounded-full bg-[#141414] text-white text-sm font-medium hover:bg-[#262626] transition-colors"
        >
          Back to Experience &amp; Projects
        </Link>
      </div>
    );
  }

  const imageSource = getProjectImage(project.image_url);
  const hasLiveDemo =
    project.project_url &&
    project.project_url.trim() !== "" &&
    !project.project_url.includes("github.com") &&
    project.project_url !== "#";
  const caseStudy = project.case_study;

  return (
    <main className="min-h-screen bg-transparent text-[#121212] pt-32 md:pt-40 pb-24 relative overflow-hidden">
      <div className="max-w-[1272px] mx-auto px-5 sm:px-6 md:px-14 mb-10 flex items-center justify-between">
        <Link
          href="/experience-projects"
          className="inline-flex items-center space-x-2 text-[13px] font-medium text-[#5c5b57] hover:text-[#121212] transition-colors py-1"
        >
          <ArrowLeft size={14} />
          <span>Back to Experience &amp; Projects</span>
        </Link>

        <div className="text-xs text-[#8b8a87] hidden sm:flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#141414]" />
          <span>Case Study — {project.title.split("—")[0].trim()}</span>
        </div>
      </div>

      <div className="max-w-[1272px] mx-auto px-5 sm:px-6 md:px-14 space-y-12 sm:space-y-16">
        <div className="reveal-item max-w-4xl space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.category && (
              <span className="text-xs font-medium text-[#141414] px-3.5 py-1 rounded-full bg-[#f3f1ec] border border-[#e6e4de]">
                {project.category}
              </span>
            )}
            {project.metrics && (
              <span className="text-xs font-medium text-[#5c5b57] px-3.5 py-1 rounded-full bg-white border border-[#e6e4de]">
                {project.metrics}
              </span>
            )}
          </div>

          <h1 className="text-[36px] sm:text-6xl md:text-[72px] font-display font-medium tracking-[-0.04em] leading-[0.98] sm:leading-[0.96] text-[#121212]">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[#5c5b57] leading-relaxed max-w-3xl">
            {project.long_description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {hasLiveDemo && (
              <a
                href={project.project_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2 px-7 py-3 rounded-full bg-[#141414] hover:bg-[#262626] text-white text-sm font-medium transition-colors shadow-[0_10px_24px_-12px_rgba(0,0,0,0.45)]"
              >
                <span>Open live demo</span>
                <ExternalLink size={14} />
              </a>
            )}

            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-full border border-[#e4e2dc] hover:bg-[#f3f1ec] bg-white text-[#141414] text-sm font-medium transition-colors"
              >
                <Github size={14} />
                <span>View repository</span>
                <ArrowUpRight size={13} />
              </a>
            )}
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {project.technologies?.map((tech: string) => (
              <span
                key={tech}
                className="px-3.5 py-1 rounded-full border border-[#e8e6e0] text-xs font-medium text-[#5c5b57] bg-white"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="reveal-item w-full aspect-[16/10] md:aspect-[16/8] relative rounded-[28px] overflow-hidden border border-[#e6e4de] bg-[#f3f1ec] shadow-[0_24px_54px_-30px_rgba(40,35,25,0.22)]">
          {imageSource ? (
            <Image
              src={imageSource}
              alt={project.title}
              fill
              className="object-cover object-center"
              sizes="(max-width: 1200px) 100vw, 1200px"
              priority
            />
          ) : (
            <div className="absolute inset-0 flex flex-col justify-center items-center p-8 text-[#787773]">
              <Code size={42} className="mb-3" />
              <div className="text-lg font-display">System Visual</div>
            </div>
          )}
        </div>

        {caseStudy && (
          <div className="reveal-item space-y-5 pt-8 border-t border-[#e8e6e0]">
            <div className="flex items-center space-x-2 text-[#787773] text-xs font-medium tracking-[0.06em] uppercase">
              <AlertCircle size={14} />
              <span>01 / Problem &amp; Constraints</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-medium tracking-[-0.03em] text-[#121212]">
              Why this system <span className="italic font-normal">needed to be built.</span>
            </h2>
            <div className="editorial-card p-7 sm:p-9 rounded-[26px]">
              <p className="text-base sm:text-lg leading-relaxed text-[#4a4946]">
                {caseStudy.problem}
              </p>
            </div>
          </div>
        )}

        {project.id === "project-2" && (
          <div className="reveal-item space-y-5 pt-8 border-t border-[#e8e6e0]">
            <div className="flex items-center space-x-2 text-[#787773] text-xs font-medium tracking-[0.06em] uppercase">
              <Activity size={14} />
              <span>Live Demonstration</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-medium tracking-[-0.03em] text-[#121212]">
              Test the 11-parameter <span className="italic font-normal">risk model live.</span>
            </h2>
            <p className="text-sm text-[#787773] max-w-2xl">
              Try the 11-parameter simulator below. Requests proxy to the Render deployment and fall back to a local heuristic estimate while the free-tier container wakes up.
            </p>
            <CrashRiskSimulator />
          </div>
        )}

        {caseStudy && (
          <div className="reveal-item space-y-8 pt-8 border-t border-[#e8e6e0]">
            <div className="flex items-center space-x-2 text-[#787773] text-xs font-medium tracking-[0.06em] uppercase">
              <Layers size={14} />
              <span>02 / Architecture &amp; Topology</span>
            </div>
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-5xl font-display font-medium tracking-[-0.03em] text-[#121212]">
                System <span className="italic font-normal">architecture &amp; flow.</span>
              </h2>
              <p className="text-base text-[#5c5b57] max-w-3xl leading-relaxed">
                {caseStudy.architecture_overview}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {caseStudy.architecture_nodes.map((node, idx) => (
                <div
                  key={idx}
                  className="editorial-card p-6 rounded-[22px] flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-medium text-[#8b8a87]">
                        Node 0{idx + 1}
                      </span>
                      {node.badge && (
                        <span className="text-[10px] font-medium px-2.5 py-0.5 rounded-full bg-[#f3f1ec] text-[#141414] border border-[#e6e4de]">
                          {node.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-display font-medium text-[#121212]">
                      {node.name}
                    </h3>
                    <div className="text-xs font-medium text-[#5c5b57]">{node.role}</div>
                  </div>
                  <p className="text-[13.5px] text-[#787773] leading-relaxed">{node.details}</p>
                  <div className="pt-3 border-t border-[#ebe9e4] flex items-center justify-between text-[11px]">
                    <span className="text-[#8b8a87]">Stack</span>
                    <span className="text-[#141414] font-medium">{node.tech}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="editorial-card rounded-[24px] p-6 sm:p-8 space-y-4">
              <div className="text-xs font-medium uppercase tracking-[0.08em] text-[#787773]">
                End-to-End Transaction Sequence
              </div>
              <div className="space-y-2.5 text-sm text-[#4a4946]">
                {caseStudy.architecture_flow.map((step, idx) => (
                  <div
                    key={idx}
                    className="flex items-start space-x-3 p-3.5 rounded-2xl bg-[#f7f5f0] border border-[#ebe9e4]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#141414] mt-2 flex-shrink-0" />
                    <span className="leading-relaxed">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {caseStudy && (
          <div className="reveal-item space-y-7 pt-8 border-t border-[#e8e6e0]">
            <div className="flex items-center space-x-2 text-[#787773] text-xs font-medium tracking-[0.06em] uppercase">
              <Shield size={14} />
              <span>03 / Decisions &amp; Tradeoffs</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-medium tracking-[-0.03em] text-[#121212]">
              Engineering tradeoffs <span className="italic font-normal">&amp; rationale.</span>
            </h2>

            <div className="space-y-4">
              {caseStudy.key_decisions.map((item, idx) => (
                <div key={idx} className="editorial-card p-7 rounded-[24px] space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ebe9e4] pb-3.5">
                    <h3 className="text-xl font-display font-medium text-[#121212]">
                      {item.decision}
                    </h3>
                    <span className="text-xs font-medium text-[#141414] px-3 py-1 rounded-full bg-[#f3f1ec] border border-[#e6e4de]">
                      Chosen: {item.choice}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
                    <div className="space-y-1">
                      <span className="text-[11px] font-medium text-[#8b8a87] uppercase tracking-wider">
                        Tradeoff Accepted
                      </span>
                      <p className="text-[#5c5b57] leading-relaxed">{item.tradeoff}</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[11px] font-medium text-[#141414] uppercase tracking-wider">
                        Core Rationale
                      </span>
                      <p className="text-[#4a4946] leading-relaxed">{item.rationale}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {caseStudy && (
          <div className="reveal-item space-y-7 pt-8 border-t border-[#e8e6e0]">
            <div className="flex items-center space-x-2 text-[#787773] text-xs font-medium tracking-[0.06em] uppercase">
              <CheckCircle2 size={14} />
              <span>04 / Key Highlights</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-medium tracking-[-0.03em] text-[#121212]">
              Implementation <span className="italic font-normal">&amp; scope.</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {caseStudy.results.map((res, idx) => (
                <div key={idx} className="editorial-card p-6 rounded-[22px] flex flex-col justify-between space-y-3">
                  <div className="text-4xl font-display font-medium tracking-[-0.035em] text-[#121212]">
                    {res.metric}
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#141414] mb-1">{res.label}</div>
                    <div className="text-xs text-[#787773] leading-relaxed">{res.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {caseStudy && (
          <div className="reveal-item space-y-7 pt-8 border-t border-[#e8e6e0]">
            <div className="flex items-center space-x-2 text-[#787773] text-xs font-medium tracking-[0.06em] uppercase">
              <HelpCircle size={14} />
              <span>05 / Retrospective</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-medium tracking-[-0.03em] text-[#121212]">
              What I would <span className="italic font-normal">change next.</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {caseStudy.retrospective.map((point, idx) => (
                <div key={idx} className="editorial-card p-6 rounded-[22px] space-y-2">
                  <div className="text-sm font-medium text-[#121212]">→ {point.title}</div>
                  <p className="text-sm text-[#787773] leading-relaxed">{point.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="pt-12 border-t border-[#e8e6e0] flex flex-col sm:flex-row items-center justify-between gap-6">
          <Link
            href="/experience-projects"
            className="text-sm font-medium text-[#5c5b57] hover:text-[#121212] inline-flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to all projects</span>
          </Link>

          <Link
            href="/tech-stack-resume"
            className="px-6 py-3 rounded-full bg-[#141414] hover:bg-[#262626] text-white font-medium text-sm transition-colors"
          >
            Tech Stack &amp; Resume →
          </Link>
        </div>
      </div>
    </main>
  );
}
