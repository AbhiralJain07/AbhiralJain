"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  MessageSquare,
  RefreshCw,
  Send,
  ShieldCheck,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Github, Linkedin } from "@/components/Icons";
import { OrbitHero } from "@/components/ui/orbit-cards-hero";
import CardsRotateSlider from "@/components/ui/cards-rotate-slider";
import LogoCloudMarquee from "@/components/ui/logo-cloud-marquee";
import { Tilt3DCard } from "@/components/ui/tech-orbit-3d";
import ParticlePortraitScroll from "@/components/ParticlePortraitScroll";
import InteractivePhotoCard from "@/components/InteractivePhotoCard";
import SectionHeader from "@/components/SectionHeader";
import MetricsGrid from "@/components/MetricsGrid";
import ExperienceCard from "@/components/ExperienceCard";
import CategoryFilter from "@/components/CategoryFilter";
import ProjectCard from "@/components/ProjectCard";
import {
  getExperiences,
  getProfile,
  getProjects,
  Experience,
  Profile,
  Project,
} from "@/lib/data";
import { PROJECT_CATEGORIES } from "@/lib/constants";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const [profile, setProfile] = useState<Profile>({
    bio_text: "",
    availability_status: true,
  });
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Contact section state
  const [copied, setCopied] = useState(false);
  const [currentTime, setCurrentTime] = useState("");
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const pageRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const resumeRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setProfile(getProfile());
    setExperiences(getExperiences());
    setProjects(getProjects());
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(now)
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Gentle entrance animations below the sticky portrait runway
      gsap.from(".about-reveal", {
        opacity: 0,
        y: 26,
        duration: 0.75,
        ease: "power3.out",
        stagger: 0.1,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 86%",
          once: true,
        },
      });

      gsap.from(".resume-card-anim", {
        opacity: 0,
        y: 28,
        duration: 0.75,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: resumeRef.current,
          start: "top 86%",
          once: true,
        },
      });

      gsap.from(".contact-card", {
        opacity: 0,
        y: 26,
        duration: 0.65,
        ease: "power3.out",
        stagger: 0.1,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: contactRef.current,
          start: "top 86%",
          once: true,
        },
      });

      // Subtle scroll-linked parallax on the biography portrait card
      gsap.to(".about-parallax", {
        y: -26,
        ease: "none",
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, pageRef);

    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [experiences.length]);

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

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("jainabhiral7@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const recipient = "jainabhiral7@gmail.com";
    const sub = subject.trim() || `Inquiry from ${senderName || "Portfolio"}`;
    const bodyContent = `${message.trim()}\n\n—\nFrom: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\nSent via Portfolio Contact Form`;
    navigator.clipboard.writeText(bodyContent);
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(bodyContent)}`;
    setStatus("success");
  };

  return (
    <main
      ref={pageRef}
      className="relative min-h-screen bg-[#fbfaf7] text-[#121212] selection:bg-[#141414] selection:text-[#fbfaf7]"
    >
      {/* --- SECTION 1: ORBIT CARDS HERO --- */}
      <div id="top" data-pose className="w-full relative z-10 scroll-mt-0">
        <OrbitHero
          brand="Abhiral"
          navItems={[
            { label: "Home", href: "#top", active: true },
            { label: "About", href: "#about" },
            { label: "Experience", href: "#experience" },
            { label: "Projects", href: "#projects" },
            { label: "Skills", href: "#skills" },
            { label: "Contact", href: "#contact" },
          ]}
          topCtaLabel="Resume"
          topCtaHref="/Abhiral_Jain_Resume.pdf"
          titleLine1="Abhiral Jain"
          titleLine2="ML Engineer & Full-Stack Developer"
          subtitle={
            "AI/ML Engineer & Full-Stack Developer building sub-200ms ML inference,\ndecoupled microservices, and high-performance interfaces."
          }
          primaryCta="View my work"
          primaryCtaHref="#projects"
          secondaryCta="Resume PDF"
          secondaryCtaHref="/Abhiral_Jain_Resume.pdf"
          portraitSrc="/projects/abhiral-orbit-cutout.png"
          portraitAlt="Abhiral Jain"
          badgeText="AI/ML ENGINEER • FULL-STACK DEV —"
          leftCardTitle={"Sub-200ms\nML inference."}
          leftCardBody={"Production models,\nreal-time APIs."}
          rightCardTitle={"EvolVIT\nLead Researcher."}
          rightCardBody={"Mentoring devs &\nshipping at scale."}
          bottomLeftText={
            profile.availability_status
              ? "Available for select\nengineering roles."
              : "Currently focused\nin build mode."
          }
          bottomRightText={"Clean code.\nReal scale."}
          ringSeconds={46}
        />
      </div>

      {/* --- SECTION 2: SCROLL-DRIVEN PARALLAX PARTICLE PORTRAIT --- */}
      <ParticlePortraitScroll />

      {/* --- SECTION 3: ABOUT / BIOGRAPHY --- */}
      <section
        id="about"
        ref={aboutRef}
        className="w-full py-16 md:py-20 px-6 md:px-14 border-t border-[#e8e6e0] relative z-10 scroll-mt-20 bg-[#fbfaf7]"
      >
        <div className="max-w-[1272px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <div className="space-y-8 order-2 lg:order-1 about-reveal">
            <SectionHeader
              badge="01 / Biography"
              title={
                <h2 className="text-4xl sm:text-5xl md:text-[52px] font-display font-medium leading-[1.02] tracking-[-0.035em] text-[#121212]">
                  Turning engineering theory{" "}
                  <span className="italic font-normal">into resilient software.</span>
                </h2>
              }
            />

            <div className="text-[#5c5b57] text-base md:text-[17px] leading-relaxed space-y-5">
              <p>
                {profile.bio_text ||
                  "I'm an AI/ML Engineer & Full-Stack Developer who loves turning real-world problems into clean, fast, and reliable software. Whether I'm training ML models to predict risk or building full-stack platforms from scratch, I focus on practical tools that genuinely help people."}
              </p>
              <p>
                As{" "}
                <span className="text-[#121212] font-medium">
                  Lead Researcher &amp; Development Lead
                </span>{" "}
                at EvolVIT (VIT Bhopal University), I lead student developer teams in architecting
                high-concurrency microservices, automating event-driven backend pipelines with n8n,
                and conducting applied machine learning research.
              </p>
            </div>

            <MetricsGrid variant="compact" className="pt-2" />
          </div>

          <div className="w-full order-1 lg:order-2 flex items-center justify-center about-reveal about-parallax">
            <InteractivePhotoCard />
          </div>
        </div>
      </section>

      {/* --- SECTION 4: EXPERIENCE (3D Cards Rotate Slider) --- */}
      <section
        id="experience"
        className="w-full border-t border-[#e8e6e0] relative z-10 scroll-mt-0 bg-[#fbfaf7]"
      >
        <CardsRotateSlider
          resetKey={`exp-${experiences.length}`}
          footerLabel="Scroll to rotate experience"
          cardClassName="w-[310px] sm:w-[340px] md:w-[365px]"
          trackPaddingClassName="pl-[calc(50vw-182px)] pr-[calc(50vw-182px)] max-md:pl-[calc(50vw-170px)] max-md:pr-[calc(50vw-170px)] max-sm:pl-[calc(50vw-155px)] max-sm:pr-[calc(50vw-155px)]"
          rotationAmount={0.9}
          verticalDrift={0.85}
          perspective={1200}
          header={
            <SectionHeader
              badge="02 / Career & Leadership"
              title={
                <h2 className="text-3xl sm:text-4xl md:text-[46px] font-display font-medium leading-[1.02] tracking-[-0.035em] text-[#121212]">
                  Work <span className="italic font-normal">experience.</span>
                </h2>
              }
              subtitle="Industry internships, production engineering, and leadership across tech communities."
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

      {/* --- SECTION 5: FEATURED PROJECTS (3D Cards Rotate Slider) --- */}
      <section
        id="projects"
        className="w-full border-t border-[#e8e6e0] relative z-10 scroll-mt-0 bg-[#fbfaf7]"
      >
        <CardsRotateSlider
          resetKey={`proj-${selectedCategory}-${filteredProjects.length}`}
          footerLabel="Scroll to rotate projects"
          cardClassName="w-[300px] sm:w-[330px] md:w-[355px]"
          trackPaddingClassName="pl-[calc(50vw-178px)] pr-[calc(50vw-178px)] max-md:pl-[calc(50vw-165px)] max-md:pr-[calc(50vw-165px)] max-sm:pl-[calc(50vw-150px)] max-sm:pr-[calc(50vw-150px)]"
          rotationAmount={0.9}
          verticalDrift={0.9}
          perspective={1200}
          header={
            <SectionHeader
              badge="03 / Production Implementations"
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

      {/* --- SECTION 6: TECHNICAL SKILLS (Logo Cloud Marquee) --- */}
      <div id="skills" className="border-t border-[#e8e6e0] relative z-10 scroll-mt-20">
        <LogoCloudMarquee />
      </div>

      {/* --- SECTION 7: RESUME --- */}
      <section
        id="resume"
        ref={resumeRef}
        className="w-full py-16 md:py-20 px-6 md:px-14 border-t border-[#e8e6e0] relative z-10 scroll-mt-20 bg-[#fbfaf7]"
      >
        <div className="max-w-[1272px] mx-auto">
          <SectionHeader
            className="mb-12"
            badge="05 / Official Document"
            title={
              <h2 className="text-4xl sm:text-5xl md:text-[54px] font-display font-medium leading-[1.02] tracking-[-0.035em] text-[#121212]">
                Curriculum <span className="italic font-normal">vitae.</span>
              </h2>
            }
            subtitle="Verified qualifications, education at VIT Bhopal University, project history, and core competencies formatted for technical evaluations."
          />

          <div className="resume-card-anim editorial-card rounded-[32px] p-8 md:p-14 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-7">
                <div className="flex items-center space-x-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-[#f3f1ec] border border-[#e6e4de] flex items-center justify-center text-[#141414]">
                    <FileText size={22} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-display font-medium text-[#121212] leading-tight">
                      Abhiral Jain — Resume
                    </h3>
                    <p className="text-xs text-[#787773]">
                      AI/ML Engineer &amp; Full-Stack Developer • Latest Edition
                    </p>
                  </div>
                </div>

                <div className="space-y-3.5 bg-[#f7f5f0] p-6 rounded-2xl border border-[#ebe9e4]">
                  <div className="flex items-start space-x-3">
                    <CheckCircle2 size={17} className="text-[#141414] mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-[#4a4946]">
                      <span className="font-medium text-[#121212]">Education:</span> VIT Bhopal University — B.Tech in Computer Science &amp; Engineering
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle2 size={17} className="text-[#141414] mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-[#4a4946]">
                      <span className="font-medium text-[#121212]">Experience:</span> EvolVIT (Lead Researcher &amp; Dev Lead), WeWin Engineering (Software Intern), DataTrack (Full Stack Intern)
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle2 size={17} className="text-[#141414] mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-[#4a4946]">
                      <span className="font-medium text-[#121212]">Key Projects:</span> Atithi (DPDP-compliant VMS, Face Recognition), CrashRisk (ML Aviation Risk Simulator), ITSM (Enterprise Multi-Tenant)
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle2 size={17} className="text-[#141414] mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-[#4a4946]">
                      <span className="font-medium text-[#121212]">Leadership Impact:</span> Founded 100th Official University Club, placed 50+ student peers into internships
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="/Abhiral_Jain_Resume.pdf"
                    download="Abhiral_Jain_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-7 py-3.5 rounded-full bg-[#141414] hover:bg-[#262626] text-white font-medium text-sm shadow-[0_10px_24px_-12px_rgba(0,0,0,0.45)] transition-colors"
                  >
                    <Download size={15} />
                    <span>Download Official PDF</span>
                  </a>

                  <a
                    href="/Abhiral_Jain_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-full border border-[#e4e2dc] hover:bg-[#f3f1ec] bg-white text-[#141414] text-sm font-medium transition-colors"
                  >
                    <span>Open in new tab</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <Tilt3DCard maxTilt={6} className="rounded-[24px]">
                  <div className="rounded-[24px] border border-[#e6e4de] bg-[#fbfaf7] p-6 space-y-5 shadow-[0_18px_36px_-24px_rgba(40,35,25,0.2)]">
                    <div className="flex items-center justify-between border-b border-[#ebe9e4] pb-3.5">
                      <div className="flex items-center space-x-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#d9d6cf]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#d9d6cf]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#d9d6cf]" />
                      </div>
                      <span className="text-[11px] text-[#8b8a87] font-medium">
                        Abhiral_Jain_Resume.pdf
                      </span>
                    </div>

                    <div className="space-y-3.5 text-xs bg-white p-5 rounded-2xl border border-[#ebe9e4]">
                      <div className="text-[#121212] font-display font-medium text-2xl leading-none">
                        Abhiral Jain
                      </div>
                      <div className="text-[#5c5b57] text-[11.5px]">
                        jainabhiral7@gmail.com • github.com/AbhiralJain07
                      </div>
                      <div className="text-[11px] text-[#8b8a87]">
                        Bhopal, MP, India • linkedin.com/in/jainabhiral
                      </div>
                      <hr className="border-[#ebe9e4]" />
                      <div className="space-y-1">
                        <div className="text-[#141414] font-medium uppercase text-[10px] tracking-[0.12em]">
                          Summary
                        </div>
                        <div className="text-[12px] text-[#5c5b57] leading-relaxed">
                          AI/ML Engineer &amp; Full-Stack Developer experienced in building production SaaS platforms, decoupled microservices, and predictive ML models with sub-200ms latency.
                        </div>
                      </div>
                    </div>

                    <a
                      href="/Abhiral_Jain_Resume.pdf"
                      download="Abhiral_Jain_Resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 rounded-full bg-[#f3f1ec] hover:bg-[#141414] hover:text-white text-[#141414] border border-[#e6e4de] text-xs font-medium flex items-center justify-center gap-2 transition-colors"
                    >
                      <Download size={14} />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </Tilt3DCard>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 8: CONTACT --- */}
      <section
        id="contact"
        ref={contactRef}
        className="w-full py-16 md:py-20 px-6 md:px-14 border-t border-[#e8e6e0] relative z-10 scroll-mt-20 bg-[#fbfaf7]"
      >
        <div className="max-w-[1272px] mx-auto">
          <div className="max-w-3xl mb-14">
            <SectionHeader
              badge="06 / Communications"
              title={
                <h2 className="text-5xl sm:text-6xl md:text-[68px] font-display font-medium leading-[0.96] tracking-[-0.04em] text-[#121212]">
                  Let&apos;s build resilient{" "}
                  <span className="italic font-normal block sm:inline">software together.</span>
                </h2>
              }
              subtitle="Have a project inquiry, software engineering role, or research collaboration? Send a message below or reach out directly."
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="contact-card editorial-card p-8 rounded-[26px]">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-2xl bg-[#f3f1ec] border border-[#e6e4de] flex items-center justify-center text-[#141414]">
                    <Mail size={20} />
                  </div>
                  <span className="text-[11px] font-medium text-[#8b8a87] uppercase tracking-wider">
                    Primary Contact
                  </span>
                </div>

                <div className="space-y-1 mb-6">
                  <div className="text-xs text-[#787773]">Direct email address</div>
                  <a
                    href="mailto:jainabhiral7@gmail.com"
                    className="text-2xl font-display font-medium text-[#121212] hover:opacity-70 transition-opacity block break-all"
                  >
                    jainabhiral7@gmail.com
                  </a>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="flex-1 py-2.5 px-4 rounded-full border border-[#e4e2dc] hover:bg-[#f3f1ec] bg-white text-xs font-medium text-[#141414] flex items-center justify-center gap-2 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check size={14} className="text-emerald-600" />
                        <span className="text-emerald-700">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>

                  <a
                    href="mailto:jainabhiral7@gmail.com"
                    className="py-2.5 px-5 rounded-full bg-[#141414] hover:bg-[#262626] text-white font-medium text-xs transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Open mail</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>

              <div className="contact-card editorial-card p-8 rounded-[26px] space-y-4">
                <div className="text-xs font-medium text-[#787773] uppercase tracking-wider">
                  Profiles
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="https://github.com/AbhiralJain07"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl border border-[#e8e6e0] bg-[#fbfaf7] hover:bg-[#f3f1ec] transition-colors group flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <Github size={19} className="text-[#141414]" />
                      <ArrowUpRight size={14} className="text-[#8b8a87] group-hover:text-[#141414] transition-colors" />
                    </div>
                    <div>
                      <div className="text-[11px] text-[#8b8a87]">Codebase</div>
                      <div className="font-display font-medium text-lg text-[#121212]">GitHub</div>
                    </div>
                  </a>

                  <a
                    href="https://linkedin.com/in/jainabhiral"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl border border-[#e8e6e0] bg-[#fbfaf7] hover:bg-[#f3f1ec] transition-colors group flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <Linkedin size={19} className="text-[#141414]" />
                      <ArrowUpRight size={14} className="text-[#8b8a87] group-hover:text-[#141414] transition-colors" />
                    </div>
                    <div>
                      <div className="text-[11px] text-[#8b8a87]">Network</div>
                      <div className="font-display font-medium text-lg text-[#121212]">LinkedIn</div>
                    </div>
                  </a>
                </div>
              </div>

              <div className="contact-card editorial-card p-6 rounded-[24px] grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[#8b8a87] text-[11px] font-medium uppercase tracking-wider">
                    <MapPin size={12} />
                    <span>Location</span>
                  </div>
                  <div className="text-sm font-medium text-[#121212]">Bhopal, MP, India</div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[#8b8a87] text-[11px] font-medium uppercase tracking-wider">
                    <Clock size={12} />
                    <span>Local time</span>
                  </div>
                  <div className="text-sm font-medium text-[#121212] tabular-nums">
                    {currentTime || "UTC+05:30"}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 contact-card">
              <div className="editorial-card rounded-[30px] p-8 md:p-10 space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-[#787773] text-xs font-medium uppercase tracking-wider">
                    <MessageSquare size={14} />
                    <span>Direct Message</span>
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-display font-medium tracking-[-0.03em] text-[#121212]">
                    Send a <span className="italic font-normal">message.</span>
                  </h3>
                  <p className="text-sm text-[#787773] leading-relaxed">
                    Opens your default email client with pre-filled details and copies a formatted draft to your clipboard.
                  </p>
                </div>

                {status === "success" ? (
                  <div className="p-8 rounded-2xl bg-[#f3f1ec] border border-[#e6e4de] text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-[#141414] text-white flex items-center justify-center mx-auto">
                      <Check size={22} />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-2xl font-display font-medium text-[#121212]">
                        Email client opened
                      </h4>
                      <p className="text-sm text-[#787773]">
                        A formatted copy of your message is also on your clipboard.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full bg-[#141414] text-white font-medium text-xs hover:bg-[#262626] transition-colors"
                    >
                      <RefreshCw size={13} />
                      <span>Compose another</span>
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5 pt-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="name-field" className="block text-xs font-medium text-[#5c5b57]">
                          Name / Organization *
                        </label>
                        <input
                          id="name-field"
                          type="text"
                          value={senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                          placeholder="Alex Smith / Studio"
                          required
                          className="w-full px-4 py-3 rounded-2xl bg-[#fbfaf7] border border-[#e6e4de] focus:border-[#141414] text-[#121212] placeholder-[#a8a69e] text-sm outline-none transition-colors"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="email-field" className="block text-xs font-medium text-[#5c5b57]">
                          Email address *
                        </label>
                        <input
                          id="email-field"
                          type="email"
                          value={senderEmail}
                          onChange={(e) => setSenderEmail(e.target.value)}
                          placeholder="alex@company.com"
                          required
                          className="w-full px-4 py-3 rounded-2xl bg-[#fbfaf7] border border-[#e6e4de] focus:border-[#141414] text-[#121212] placeholder-[#a8a69e] text-sm outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="subject-field" className="block text-xs font-medium text-[#5c5b57]">
                        Subject
                      </label>
                      <input
                        id="subject-field"
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Full-Stack / ML Engineering Role"
                        className="w-full px-4 py-3 rounded-2xl bg-[#fbfaf7] border border-[#e6e4de] focus:border-[#141414] text-[#121212] placeholder-[#a8a69e] text-sm outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="message-field" className="block text-xs font-medium text-[#5c5b57]">
                        Message *
                      </label>
                      <textarea
                        id="message-field"
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about the role, project, or collaboration..."
                        required
                        className="w-full px-4 py-3 rounded-2xl bg-[#fbfaf7] border border-[#e6e4de] focus:border-[#141414] text-[#121212] placeholder-[#a8a69e] text-sm outline-none transition-colors resize-none"
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="text-xs text-[#8b8a87] flex items-center gap-1.5">
                        <ShieldCheck size={14} className="text-[#141414]" />
                        <span>Direct inbox link • No third-party tracking</span>
                      </div>

                      <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-7 py-3.5 rounded-full bg-[#141414] hover:bg-[#262626] text-white font-medium text-sm shadow-[0_10px_24px_-12px_rgba(0,0,0,0.45)] transition-colors"
                      >
                        <Send size={14} />
                        <span>Send message</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
