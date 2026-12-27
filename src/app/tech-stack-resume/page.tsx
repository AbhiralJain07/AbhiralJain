"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { Download, ExternalLink, FileText, CheckCircle2, ArrowRight } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import LogoCloudMarquee from "@/components/ui/logo-cloud-marquee";
import { Tilt3DCard } from "@/components/ui/tech-orbit-3d";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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
    <main className="min-h-screen bg-[#fbfaf7] text-[#121212] pt-32 md:pt-40 pb-24">
      <section ref={headerRef} className="max-w-[1272px] mx-auto px-6 md:px-14 mb-16">
        <SectionHeader
          className="page-header-anim"
          badge="02 / Capabilities & Credentials"
          title={
            <h1 className="text-5xl sm:text-6xl md:text-[76px] font-display font-medium leading-[0.94] tracking-[-0.045em] text-[#121212]">
              Tech stack &amp;{" "}
              <span className="italic font-normal block">official resume.</span>
            </h1>
          }
          subtitle="Curated stack of full-stack web, machine learning, and automation frameworks utilized across production deployments, alongside my downloadable curriculum vitae."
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

      {/* Logo Cloud Marquee Tech Stack */}
      <div id="tech-section" className="border-t border-[#e8e6e0]">
        <LogoCloudMarquee badge="Architectural Stack" />
      </div>

      {/* Resume Card */}
      <section
        id="resume-section"
        ref={resumeRef}
        className="max-w-[1272px] mx-auto px-6 md:px-14 py-20 border-t border-[#e8e6e0]"
      >
        <SectionHeader
          className="mb-12"
          badge="Official Document"
          title={
            <h2 className="text-4xl sm:text-5xl font-display font-medium leading-[1.02] tracking-[-0.035em] text-[#121212]">
              Curriculum <span className="italic font-normal">vitae.</span>
            </h2>
          }
          subtitle="Verified qualifications, education at VIT Bhopal University, project history, and core competencies formatted for recruitment and technical evaluations."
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
                    <span className="font-medium text-[#121212]">Experience:</span> EvolVIT (President), WeWin Engineering (Software Intern), DataTrack (Full Stack Intern)
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle2 size={17} className="text-[#141414] mt-0.5 flex-shrink-0" />
                  <div className="text-sm text-[#4a4946]">
                    <span className="font-medium text-[#121212]">Key Projects:</span> Atithi (DPDP-compliant VMS, Face Recognition), CrashRisk (ML Aviation Risk Simulator)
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
      </section>

      {/* Bottom CTA */}
      <section className="max-w-[1272px] mx-auto px-6 md:px-14 pt-12 border-t border-[#e8e6e0] flex flex-col sm:flex-row items-center justify-between gap-6">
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
