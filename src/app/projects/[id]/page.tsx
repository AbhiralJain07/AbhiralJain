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
import Magnetic from "@/components/Magnetic";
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
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 }
      );
    }
  }, [project]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b0b0c] flex flex-col justify-center items-center font-mono text-xs uppercase tracking-widest text-zinc-500">
        [ Loading Case Study Specification... ]
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-[#0b0b0c] flex flex-col justify-center items-center px-6 text-center">
        <h1 className="text-2xl font-display font-bold mb-4 uppercase text-[#f5f5f7]">Project Not Found</h1>
        <p className="text-sm text-zinc-500 mb-8 max-w-sm">
          The project you are looking for does not exist or has been relocated.
        </p>
        <Magnetic>
          <Link
            href="/experience-projects"
            className="px-6 py-3 rounded-full border border-accent text-accent text-xs tracking-widest uppercase font-semibold hover:bg-accent hover:text-black transition-colors"
          >
            Back to Experience & Projects
          </Link>
        </Magnetic>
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
    <main className="min-h-screen bg-[#0b0b0c] text-[#f5f5f7] pt-28 md:pt-36 pb-24 relative overflow-hidden">
      {/* Background radial atmosphere */}
      <div className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-accent/5 rounded-full blur-[140px] -z-10" />

      {/* Top Banner Navigation Bar */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-10 flex items-center justify-between">
        <Magnetic>
          <Link
            href="/experience-projects"
            className="flex items-center space-x-2 text-xs font-mono tracking-widest uppercase font-semibold text-zinc-400 hover:text-accent transition-colors py-2"
          >
            <ArrowLeft size={14} />
            <span>Back to Experience & Projects</span>
          </Link>
        </Magnetic>

        <div className="text-[10px] font-mono text-zinc-500 tracking-wider hidden sm:flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span>CASE STUDY // {project.title.split("—")[0].trim().toUpperCase()}</span>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
        {/* Title Header */}
        <div className="reveal-item max-w-4xl space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            {project.category && (
              <span className="text-[10px] font-mono uppercase tracking-widest text-accent px-3 py-1 rounded-full bg-accent/10 border border-accent/20">
                {project.category}
              </span>
            )}
            {project.metrics && (
              <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 px-3 py-1 rounded-full bg-[#141418] border border-borderDark">
                {project.metrics}
              </span>
            )}
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold tracking-tight uppercase leading-[0.95]">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg md:text-xl font-light text-zinc-300 leading-relaxed max-w-3xl">
            {project.long_description}
          </p>

          {/* Action CTAs & Tech badges */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            {hasLiveDemo && (
              <Magnetic strength={0.3} range={60}>
                <a
                  href={project.project_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-2 px-7 py-3.5 rounded-full bg-accent text-black text-xs font-bold uppercase tracking-wider hover:bg-[#00c5dd] transition-all duration-300 shadow-[0_0_20px_rgba(0,229,255,0.35)]"
                >
                  <span>Launch Live System</span>
                  <ExternalLink size={14} />
                </a>
              </Magnetic>
            )}

            {project.github_url && (
              <Magnetic strength={0.3} range={60}>
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-full border border-borderDark text-zinc-300 hover:border-accent hover:text-accent text-xs font-mono font-medium uppercase tracking-wider transition-all duration-300 bg-[#121214]"
                >
                  <Github size={14} />
                  <span>View Repository</span>
                  <ArrowUpRight size={13} />
                </a>
              </Magnetic>
            )}
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {project.technologies?.map((tech: string) => (
              <span
                key={tech}
                className="px-3.5 py-1.5 rounded-full border border-borderDark text-[10px] tracking-wider uppercase font-mono text-zinc-300 bg-[#121214]/80"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Hero Mockup Visual */}
        <div className="reveal-item w-full aspect-[16/10] md:aspect-[16/8] relative rounded-2xl overflow-hidden border border-borderDark/80 bg-zinc-950 shadow-2xl">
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
            <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-indigo-900/30 flex flex-col justify-center items-center p-8">
              <Code size={48} className="text-accent mb-4 animate-pulse" />
              <div className="text-lg font-display text-zinc-400">Mockup Visual Concept</div>
            </div>
          )}
        </div>

        {/* ================= SECTION 1: PROBLEM STATEMENT & CONSTRAINTS ================= */}
        {caseStudy && (
          <div className="reveal-item space-y-6 pt-6 border-t border-borderDark">
            <div className="flex items-center space-x-2 text-accent text-xs font-mono tracking-widest uppercase">
              <AlertCircle size={14} />
              <span>01 / The Problem &amp; Core Constraints</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-display font-extrabold uppercase tracking-tight">
              Why this system needed to be built.
            </h2>
            <div className="bg-[#121216] border border-borderDark p-6 sm:p-8 rounded-2xl">
              <p className="text-base sm:text-lg font-light leading-relaxed text-zinc-300 font-sans">
                {caseStudy.problem}
              </p>
            </div>
          </div>
        )}

        {/* ================= SPECIAL EMBED: LIVE CRASHRISK SIMULATOR ================= */}
        {project.id === "project-2" && (
          <div className="reveal-item space-y-6 pt-6 border-t border-borderDark">
            <div className="flex items-center space-x-2 text-amber-400 text-xs font-mono tracking-widest uppercase">
              <Activity size={14} />
              <span>Live Demonstration // In-Browser Simulator</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-display font-extrabold uppercase tracking-tight">
              Test the 11-Parameter Risk Model Live.
            </h2>
            <p className="text-sm text-zinc-400 max-w-2xl font-sans">
              Interact with the live simulator below. Parameters trigger real-time inference on the Flask backend, computing risk tiers, confidence vectors, and factor attributions.
            </p>
            <CrashRiskSimulator />
          </div>
        )}

        {/* ================= SECTION 2: SYSTEM ARCHITECTURE & TOPOLOGY ================= */}
        {caseStudy && (
          <div className="reveal-item space-y-8 pt-6 border-t border-borderDark">
            <div className="flex items-center space-x-2 text-accent text-xs font-mono tracking-widest uppercase">
              <Layers size={14} />
              <span>02 / Architecture &amp; System Topology</span>
            </div>
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-4xl font-display font-extrabold uppercase tracking-tight">
                Decoupled Microservice Architecture
              </h2>
              <p className="text-base font-light text-zinc-300 max-w-3xl leading-relaxed">
                {caseStudy.architecture_overview}
              </p>
            </div>

            {/* Visual Microservice Architecture Diagram Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {caseStudy.architecture_nodes.map((node, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-xl bg-[#121215] border border-borderDark hover:border-accent/50 transition-all duration-300 flex flex-col justify-between space-y-4 group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                        NODE 0{idx + 1}
                      </span>
                      {node.badge && (
                        <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-accent/10 text-accent border border-accent/20">
                          {node.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-display font-bold uppercase text-white group-hover:text-accent transition-colors">
                      {node.name}
                    </h3>
                    <div className="text-xs font-mono text-zinc-400 font-semibold">{node.role}</div>
                  </div>

                  <p className="text-xs text-zinc-300 leading-relaxed font-sans">{node.details}</p>

                  <div className="pt-3 border-t border-borderDark/60 flex items-center justify-between text-[10px] font-mono text-zinc-500">
                    <span>STACK:</span>
                    <span className="text-zinc-400 font-medium">{node.tech}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* End-to-End Execution Flow Sequence */}
            <div className="bg-[#0e0e12] border border-borderDark rounded-2xl p-6 sm:p-8 space-y-4">
              <div className="text-xs font-mono uppercase tracking-widest text-accent font-bold">
                [ End-to-End Transaction Sequence ]
              </div>
              <div className="space-y-2.5 font-mono text-xs sm:text-sm text-zinc-300">
                {caseStudy.architecture_flow.map((step, idx) => (
                  <div
                    key={idx}
                    className="flex items-start space-x-3 p-3 rounded-lg bg-[#141418] border border-borderDark/50"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                    <span className="leading-relaxed">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= SECTION 3: KEY DECISIONS & TRADEOFFS ================= */}
        {caseStudy && (
          <div className="reveal-item space-y-8 pt-6 border-t border-borderDark">
            <div className="flex items-center space-x-2 text-accent text-xs font-mono tracking-widest uppercase">
              <Shield size={14} />
              <span>03 / Key Architectural Decisions &amp; Tradeoffs</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-display font-extrabold uppercase tracking-tight">
              Engineering Tradeoffs &amp; Rationale
            </h2>

            <div className="space-y-4">
              {caseStudy.key_decisions.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#121216] border border-borderDark space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-borderDark/60 pb-3">
                    <h3 className="text-base sm:text-lg font-display font-bold uppercase text-white">
                      {item.decision}
                    </h3>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-accent px-2.5 py-1 rounded bg-accent/10 border border-accent/20">
                      Chosen: {item.choice}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1 text-xs sm:text-sm">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-bold">
                        Tradeoff Accepted
                      </span>
                      <p className="text-zinc-400 font-sans leading-relaxed">{item.tradeoff}</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider font-bold">
                        Core Rationale
                      </span>
                      <p className="text-zinc-300 font-sans leading-relaxed">{item.rationale}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= SECTION 4: QUANTIFIED RESULTS ================= */}
        {caseStudy && (
          <div className="reveal-item space-y-8 pt-6 border-t border-borderDark">
            <div className="flex items-center space-x-2 text-emerald-400 text-xs font-mono tracking-widest uppercase">
              <CheckCircle2 size={14} />
              <span>04 / Verified Results &amp; Telemetry</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-display font-extrabold uppercase tracking-tight">
              Performance, Compliance &amp; Impact
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {caseStudy.results.map((res, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-xl bg-[#121215] border border-borderDark flex flex-col justify-between space-y-3"
                >
                  <div className="text-3xl sm:text-4xl font-display font-extrabold text-accent">
                    {res.metric}
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-white font-bold mb-1">
                      {res.label}
                    </div>
                    <div className="text-xs text-zinc-400 leading-relaxed font-sans">{res.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= SECTION 5: WHAT I WOULD CHANGE / RETROSPECTIVE ================= */}
        {caseStudy && (
          <div className="reveal-item space-y-8 pt-6 border-t border-borderDark">
            <div className="flex items-center space-x-2 text-zinc-400 text-xs font-mono tracking-widest uppercase">
              <HelpCircle size={14} />
              <span>05 / Retrospective: What I Would Change &amp; Next Steps</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-display font-extrabold uppercase tracking-tight">
              Engineering Retrospective
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {caseStudy.retrospective.map((point, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-xl bg-[#0e0e11] border border-borderDark/80 space-y-2.5"
                >
                  <div className="flex items-center space-x-2 text-xs font-mono text-accent font-bold uppercase tracking-wider">
                    <span>→</span>
                    <span>{point.title}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Navigation Switcher */}
        <div className="pt-12 border-t border-borderDark flex flex-col sm:flex-row items-center justify-between gap-6">
          <Link
            href="/experience-projects"
            className="text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-accent flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to All Projects</span>
          </Link>

          <Link
            href="/tech-stack-resume"
            className="px-6 py-3 rounded-full bg-accent text-black font-bold text-xs uppercase tracking-widest hover:bg-[#00c5dd] transition-all"
          >
            View Tech Stack &amp; Resume →
          </Link>
        </div>
      </div>
    </main>
  );
}
