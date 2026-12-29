"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "@/components/SectionHeader";
import LogoCloudMarquee from "@/components/ui/logo-cloud-marquee";
import ResumeCard from "@/components/ResumeCard";
import { SITE_CONFIG } from "@/lib/site-config";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function TechStackResumePage() {
  const headerRef = useRef<HTMLDivElement>(null);
  const resumeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".page-header-anim",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.1 }
      );

      gsap.fromTo(
        ".resume-card-anim",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: { trigger: resumeRef.current, start: "top 82%" },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="min-h-screen bg-transparent text-[#121212] pt-32 md:pt-40 pb-24">
      <section ref={headerRef} className="max-w-[1272px] mx-auto px-5 sm:px-6 md:px-14 mb-12 sm:mb-16">
        <SectionHeader
          className="page-header-anim"
          badge="02 / Capabilities & Credentials"
          title={
            <h1 className="text-[40px] sm:text-6xl md:text-[76px] font-display font-medium leading-[0.94] tracking-[-0.045em] text-[#121212]">
              Tech stack &amp;{" "}
              <span className="italic font-normal block">official resume.</span>
            </h1>
          }
          subtitle="Core languages, web frameworks, and ML tools used across my coursework, internships, and shipped projects, alongside my downloadable resume."
          actions={
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#resume-section"
                className="px-6 py-2.5 rounded-full bg-[#141414] hover:bg-[#262626] text-white font-medium text-[13px] transition-colors inline-flex items-center gap-2"
              >
                <Download size={14} />
                <span>Download Resume</span>
              </a>
              <a
                href="#tech-section"
                className="px-5 py-2.5 rounded-full border border-[#e4e2dc] hover:bg-[#f3f1ec] bg-white text-[#141414] text-[13px] font-medium transition-colors"
              >
                Explore stack ↓
              </a>
            </div>
          }
        />
      </section>

      <div id="tech-section" className="border-t border-[#e8e6e0]">
        <LogoCloudMarquee badge="Architectural Stack" />
      </div>

      <section
        id="resume-section"
        ref={resumeRef}
        className="max-w-[1272px] mx-auto px-5 sm:px-6 md:px-14 py-14 sm:py-20 border-t border-[#e8e6e0]"
      >
        <SectionHeader
          className="mb-12"
          badge="Official Document"
          title={
            <h2 className="text-4xl sm:text-5xl font-display font-medium leading-[1.02] tracking-[-0.035em] text-[#121212]">
              Curriculum <span className="italic font-normal">vitae.</span>
            </h2>
          }
          subtitle={`Verified qualifications, education at ${SITE_CONFIG.education.institution}, project history, and core competencies formatted for recruitment and technical evaluations.`}
        />

        <ResumeCard />
      </section>

      <section className="max-w-[1272px] mx-auto px-5 sm:px-6 md:px-14 pt-12 border-t border-[#e8e6e0] flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <div className="text-2xl font-display font-medium text-[#121212]">
            Ready to discuss a project or role?
          </div>
          <p className="text-sm text-[#787773]">
            Direct communication channels are available on the contact page.
          </p>
        </div>

        <Link
          href="/get-in-touch"
          className="px-6 py-3 rounded-full bg-[#141414] hover:bg-[#262626] text-white font-medium text-sm transition-colors inline-flex items-center gap-2"
        >
          <span>Get in touch</span>
          <ArrowRight size={14} />
        </Link>
      </section>
    </main>
  );
}
