"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Briefcase,
  Layers,
  Send,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Download,
  Terminal as TerminalIcon,
  CheckCircle2,
} from "lucide-react";
import { Github } from "@/components/Icons";
import dynamic from "next/dynamic";
import InteractivePhotoCard from "@/components/InteractivePhotoCard";
import SectionHeader from "@/components/SectionHeader";
import MetricsGrid from "@/components/MetricsGrid";
import PortalCard from "@/components/PortalCard";
import Magnetic from "@/components/Magnetic";
import { getProfile, getProjects, Profile, Project } from "@/lib/data";
import { getProjectImage } from "@/lib/utils";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Centrepiece = dynamic(() => import("@/components/Centrepiece"), { ssr: false });

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const [profile, setProfile] = useState<Profile>({
    bio_text: "",
    availability_status: true,
  });
  const [projects, setProjects] = useState<Project[]>([]);

  const heroRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const portalSectionRef = useRef<HTMLDivElement>(null);
  const featuredSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setProfile(getProfile());
    setProjects(getProjects());
  }, []);

  useEffect(() => {
    const gsapContext = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        ".reveal-line",
        { y: "120%", skewY: 8 },
        { y: "0%", skewY: 0, duration: 1.1, ease: "power4.out", stagger: 0.1 }
      ).fromTo(
        ".reveal-fade",
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.05 },
        "-=0.6"
      );

      if (scrollCueRef.current) {
        gsap.to(scrollCueRef.current, {
          opacity: 0,
          y: 20,
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom 80%",
            scrub: true,
          },
        });
      }

      gsap.fromTo(
        ".portal-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: portalSectionRef.current,
            start: "top 75%",
          },
        }
      );
    });

    return () => gsapContext.revert();
  }, []);

  return (
    <main className="relative min-h-screen bg-[#0b0b0c] text-[#f5f5f7] selection:bg-accent selection:text-black">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-accent/5 rounded-full blur-[140px] -z-10" />

      {/* --- SECTION 1: HERO / INTRO CONTENT --- */}
      <section
        ref={heroRef}
        data-pose
        className="min-h-[90vh] w-full flex flex-col justify-between pt-28 sm:pt-32 pb-12 px-6 md:px-12 max-w-7xl mx-auto relative z-10"
      >
        {/* Top Status Bar: Availability Badge + Terminal Hint */}
        <div className="reveal-fade flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center space-x-3">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                profile.availability_status
                  ? "bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]"
                  : "bg-zinc-500"
              }`}
            />
            <span className="text-[10px] tracking-widest font-bold text-zinc-400 uppercase font-mono">
              {profile.availability_status
                ? "Available for select engineering & research roles"
                : "Unavailable / In Build Mode"}
            </span>
          </div>

          {/* Interactive terminal hint */}
          <button
            onClick={() => window.dispatchEvent(new CustomEvent("toggle-terminal"))}
            className="flex items-center space-x-2 text-[10px] font-mono text-zinc-400 hover:text-accent uppercase tracking-widest border border-borderDark/80 hover:border-accent/40 px-3 py-1 rounded-full bg-[#121214]/60 transition-all cursor-pointer"
            title="Click or press backtick (`) to open AJ_OS terminal"
          >
            <TerminalIcon size={11} className="text-accent" />
            <span>Press <kbd className="px-1 py-0.2 rounded bg-black border border-borderDark text-accent font-bold">`</kbd> for Terminal</span>
          </button>
        </div>

        {/* Hero 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center my-auto py-4">
          {/* Left Column: Identity, Role, Value Prop, CTAs & Specs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            {/* Standardized Professional Identity Badge */}
            <div className="reveal-fade inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/5 backdrop-blur-sm shadow-[0_0_15px_rgba(0,229,255,0.08)]">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-accent font-mono text-xs font-semibold uppercase tracking-wider">
                AI/ML Engineer &amp; Full-Stack Developer
              </span>
            </div>

            {/* Main Name Heading */}
            <div className="reveal-fade space-y-1">
              <h1 className="text-5xl sm:text-6xl md:text-7xl xl:text-[5.25rem] font-display font-extrabold uppercase tracking-tight leading-[0.92]">
                <span className="text-[#f5f5f7]">ABHIRAL</span>{" "}
                <span className="text-accent drop-shadow-[0_0_30px_rgba(0,229,255,0.45)]">
                  JAIN
                </span>
              </h1>
            </div>

            {/* Value Proposition */}
            <p className="reveal-fade text-base sm:text-lg md:text-xl text-zinc-300 font-light leading-relaxed max-w-xl">
              I build intelligent production systems at the intersection of machine learning, decoupled backend microservices, and high-performance user interfaces.
            </p>

            {/* Hero CTAs */}
            <div className="reveal-fade flex flex-wrap items-center gap-4 pt-1">
              <Magnetic strength={0.3} range={70}>
                <Link
                  href="/experience-projects"
                  className="group inline-flex items-center space-x-2.5 px-7 py-4 rounded-full bg-accent text-black font-bold text-xs uppercase tracking-widest hover:bg-[#00c5dd] hover:shadow-[0_0_25px_rgba(0,229,255,0.45)] transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>VIEW MY WORK</span>
                  <span className="text-sm font-bold transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </Magnetic>

              <Magnetic strength={0.3} range={70}>
                <a
                  href="/Abhiral_Jain_Resume.pdf"
                  download="Abhiral_Jain_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center space-x-2.5 px-7 py-4 rounded-full border border-borderDark hover:border-accent bg-[#121214]/80 hover:bg-[#151518] text-zinc-200 hover:text-white text-xs uppercase tracking-widest transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <Download size={14} />
                  <span>DOWNLOAD RESUME</span>
                </a>
              </Magnetic>
            </div>

            {/* Tech Spec Telemetry Bar */}
            <div className="reveal-fade pt-4 border-t border-borderDark/60 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-zinc-400">
              <div className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span className="text-[#f5f5f7] font-semibold">&lt; 200ms</span>
                <span>ML Inference</span>
              </div>
              <div className="hidden sm:block text-zinc-600">•</div>
              <div className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span className="text-[#f5f5f7] font-semibold">DPDP 2023</span>
                <span>Compliant Microservices</span>
              </div>
              <div className="hidden sm:block text-zinc-600">•</div>
              <div className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span className="text-[#f5f5f7] font-semibold">EvolVIT</span>
                <span>Lead Researcher &amp; Dev Lead</span>
              </div>
            </div>
          </div>

          {/* Right column: Particle Agent centrepiece (subtle background on mobile) */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 opacity-25 lg:pointer-events-auto lg:static lg:inset-auto lg:z-auto lg:col-span-5 lg:h-[520px] xl:h-[600px] lg:w-[110%] lg:-ml-[5%] lg:opacity-100"
          >
            <Centrepiece />
          </div>
        </div>

        {/* Scroll cue indicator */}
        <div
          ref={scrollCueRef}
          className="flex flex-col items-center space-y-2 pointer-events-none opacity-80 pt-4"
        >
          <span className="text-[9px] tracking-widest uppercase text-zinc-500 font-mono">
            Scroll to explore featured systems
          </span>
          <div className="h-7 w-[1px] bg-gradient-to-b from-zinc-600 to-transparent relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-accent animate-bounce" />
          </div>
        </div>
      </section>

      {/* ================= SECTION 2: FEATURED WORK DIRECTLY ON HOMEPAGE ================= */}
      <section
        id="featured-work"
        ref={featuredSectionRef}
        data-pose
        className="w-full py-24 px-6 md:px-12 border-t border-borderDark relative z-10"
      >
        <div className="max-w-7xl mx-auto space-y-16">
          {/* Header with View All Link */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeader
              badge="01 / Featured Systems &amp; Research"
              title="Architected for Production."
              subtitle="Production systems bridging machine learning, decoupled microservices, and compliance."
            />
            <Magnetic strength={0.2} range={50}>
              <Link
                href="/experience-projects"
                className="inline-flex items-center space-x-2 text-xs font-mono font-bold uppercase tracking-widest text-accent hover:text-white transition-colors border border-accent/30 hover:border-accent px-4 py-2 rounded-full self-start md:self-auto cursor-pointer"
              >
                <span>All Projects ({projects.length})</span>
                <ArrowRight size={13} />
              </Link>
            </Magnetic>
          </div>

          {/* 3 Featured Project Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {projects.slice(0, 3).map((project, idx) => {
              const projectImg = getProjectImage(project.image_url) || getProjectImage(project.id) || "/projects/atithi.jpg";
              const hasLive =
                project.project_url &&
                project.project_url !== "#" &&
                !project.project_url.includes("github.com");

              return (
                <div
                  key={project.id}
                  data-cursor="VIEW"
                  className="group rounded-2xl bg-[#111114] border border-borderDark hover:border-accent/50 transition-all duration-500 flex flex-col overflow-hidden hover:shadow-[0_10px_40px_rgba(0,0,0,0.8)] hover:-translate-y-1 relative"
                >
                  {/* Subtle top indicator bar */}
                  <div className="h-1 w-full bg-gradient-to-r from-transparent via-accent/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="p-7 flex flex-col flex-1 justify-between space-y-6">
                    {/* Top Meta info */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
                          0{idx + 1} / 03
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full border border-borderDark bg-[#16161b] text-accent font-mono text-[9px] uppercase tracking-wider">
                          {project.category}
                        </span>
                      </div>

                      {/* Project Image Banner */}
                      <Link
                        href={`/projects/${project.id}`}
                        className="block relative w-full h-44 rounded-xl overflow-hidden bg-black/60 border border-borderDark/60 group-hover:border-accent/40 transition-colors"
                      >
                        <Image
                          src={projectImg}
                          alt={project.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 33vw"
                          className="object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111114] via-transparent to-transparent opacity-80" />
                        
                        {/* Verified Metric Pill overlay */}
                        {project.metrics && (
                          <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-black/85 backdrop-blur-md border border-white/10 text-[10px] font-mono font-semibold text-emerald-400 flex items-center space-x-1.5 shadow-lg">
                            <CheckCircle2 size={11} className="text-emerald-400" />
                            <span>{project.metrics}</span>
                          </div>
                        )}
                      </Link>

                      {/* Title & Description */}
                      <div className="space-y-2">
                        <Link href={`/projects/${project.id}`}>
                          <h3 className="text-xl font-display font-bold uppercase text-[#f5f5f7] group-hover:text-accent transition-colors">
                            {project.title}
                          </h3>
                        </Link>
                        <p className="text-xs text-zinc-400 font-light leading-relaxed line-clamp-3">
                          {project.description}
                        </p>
                      </div>

                      {/* Real Architecture Highlight */}
                      {project.case_study?.architecture_overview && (
                        <div className="p-3 rounded-lg bg-[#141418] border border-borderDark/70 text-[11px] font-mono text-zinc-300">
                          <span className="text-accent font-semibold block text-[10px] uppercase mb-0.5">
                            Key Architecture:
                          </span>
                          <span className="line-clamp-2 text-zinc-400">
                            {project.case_study.architecture_overview}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Bottom Tech Tags & External Links */}
                    <div className="space-y-4 pt-2 border-t border-borderDark/60">
                      {/* Tech stack badges */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#18181f] text-zinc-400 border border-white/5"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 4 && (
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded text-zinc-500">
                            +{project.technologies.length - 4}
                          </span>
                        )}
                      </div>

                      {/* Footer Actions */}
                      <div className="flex items-center justify-between pt-1 text-xs font-mono">
                        <Link
                          href={`/projects/${project.id}`}
                          className="inline-flex items-center space-x-1.5 text-white hover:text-accent font-bold uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          <span>Case Study</span>
                          <ArrowRight size={13} />
                        </Link>

                        <div className="flex items-center space-x-3 text-zinc-400">
                          {hasLive && (
                            <a
                              href={project.project_url}
                              target="_blank"
                              rel="noreferrer"
                              className="hover:text-accent transition-colors"
                              title="Visit Live Application"
                            >
                              <ExternalLink size={14} />
                            </a>
                          )}
                          {project.github_url && (
                            <a
                              href={project.github_url}
                              target="_blank"
                              rel="noreferrer"
                              className="hover:text-accent transition-colors"
                              title="Inspect GitHub Repository"
                            >
                              <Github size={14} />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- SECTION 3: BIOGRAPHY & 3D INTERACTION --- */}
      <section
        id="about"
        data-pose
        className="w-full flex items-center py-24 px-6 md:px-12 border-t border-borderDark relative z-10"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Bio text column */}
          <div className="space-y-8 order-2 lg:order-1">
            <SectionHeader
              badge="02 / Biography"
              title="Turning engineering theory into resilient software."
            />

            <div className="text-zinc-400 font-light text-base md:text-lg leading-relaxed space-y-6">
              <p>
                {profile.bio_text ||
                  "I'm an AI/ML Engineer & Full-Stack Developer who loves turning real-world problems into clean, fast, and reliable software. Whether I'm training ML models to predict risk or building full-stack platforms from scratch, I focus on practical tools that genuinely help people."}
              </p>
              <p>
                As <span className="text-[#f5f5f7] font-semibold">Lead Researcher &amp; Development Lead</span> at EvolVIT (VIT Bhopal University), I lead student developer teams in architecting high-concurrency microservices, automating event-driven backend pipelines with n8n, and conducting applied machine learning research. Beyond shipping code, I enjoy mentoring peers, building open-source tools, and placing student developers into verified engineering internships.
              </p>
            </div>

            {/* Compact Metric Stats Strip */}
            <MetricsGrid variant="compact" className="pt-4" />
          </div>

          {/* Interactive 3D Photo Component */}
          <div className="w-full order-1 lg:order-2 flex items-center justify-center">
            <InteractivePhotoCard />
          </div>
        </div>
      </section>

      {/* --- SECTION 4: MULTI-PAGE PORTAL DIRECTORY --- */}
      <section
        ref={portalSectionRef}
        data-pose
        className="w-full py-24 px-6 md:px-12 border-t border-borderDark relative z-10"
      >
        <div className="max-w-7xl mx-auto w-full space-y-16">
          <SectionHeader
            badge="03 / Site Directory"
            title="Explore Dedicated Sections."
            subtitle="Navigate through focused pages dedicated to industry experience, production projects, verified skills, and direct contact."
          />

          {/* 3 Primary Navigation Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <PortalCard
              href="/experience-projects"
              icon={Briefcase}
              pageNumber="01"
              title="Experience &amp; Projects"
              description="Career trajectory at EvolVIT, WeWin, and DataTrack, coupled with deep-dives into production software like Atithi &amp; CrashRisk."
              actionText="View Timeline &amp; Works"
            />
            <PortalCard
              href="/skills"
              icon={Layers}
              pageNumber="02"
              title="Verified Stack"
              description="Comprehensive breakdown of machine learning toolchains, backend microservices, database architectures, and UI engineering."
              actionText="Inspect Technical Stack"
            />
            <PortalCard
              href="/get-in-touch"
              icon={Send}
              pageNumber="03"
              title="Get in Touch"
              description="Direct communication portal for engineering inquiries, research collaborations, internships, and full-time opportunities."
              actionText="Send Direct Dispatch"
            />
          </div>
        </div>
      </section>

      {/* --- SECTION 5: CALL TO ACTION FOOTER BANNER --- */}
      <section data-pose className="w-full py-20 px-6 md:px-12 border-t border-borderDark relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border border-accent/30 bg-accent/10 text-accent font-mono text-[11px] uppercase tracking-wider">
            <Sparkles size={12} />
            <span>Ready for Production Deployment</span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold uppercase tracking-tight text-[#f5f5f7]">
            Let&apos;s build resilient <br className="hidden sm:inline" />
            <span className="text-accent">software together.</span>
          </h2>

          <p className="text-zinc-400 font-light text-base sm:text-lg max-w-2xl mx-auto">
            Available for software engineering roles, machine learning research fellowships, and full-stack architecture engagements.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Magnetic strength={0.25} range={60}>
              <Link
                href="/get-in-touch"
                className="px-8 py-4 rounded-full bg-accent text-black font-bold text-xs uppercase tracking-widest hover:bg-[#00c5dd] hover:shadow-[0_0_25px_rgba(0,229,255,0.4)] transition-all duration-300 cursor-pointer"
              >
                START A CONVERSATION →
              </Link>
            </Magnetic>
            <Magnetic strength={0.25} range={60}>
              <a
                href="/Abhiral_Jain_Resume.pdf"
                download="Abhiral_Jain_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full border border-borderDark hover:border-accent bg-[#121214]/60 text-zinc-300 hover:text-white text-xs font-semibold uppercase tracking-widest transition-all duration-300 cursor-pointer"
              >
                DOWNLOAD CV (PDF)
              </a>
            </Magnetic>
          </div>
        </div>
      </section>
    </main>
  );
}
