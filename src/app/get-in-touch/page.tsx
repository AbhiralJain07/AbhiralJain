"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import SectionHeader from "@/components/SectionHeader";
import ContactSection from "@/components/ContactSection";

export default function GetInTouchPage() {
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-anim",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.1 }
      );
      gsap.fromTo(
        ".contact-card",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: "power3.out",
          stagger: 0.1,
          delay: 0.15,
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <main className="min-h-screen bg-transparent text-[#121212] pt-32 md:pt-40 pb-24">
      <div className="max-w-[1272px] mx-auto px-5 sm:px-6 md:px-14">
        <div ref={headerRef} className="max-w-3xl mb-10 sm:mb-16">
          <SectionHeader
            className="contact-anim"
            badge="03 / Communications"
            title={
              <h1 className="text-[40px] sm:text-6xl md:text-[76px] font-display font-medium leading-[0.94] tracking-[-0.045em] text-[#121212]">
                Get in <span className="italic font-normal">touch.</span>
              </h1>
            }
            subtitle="Have a project inquiry, software engineering role, or research collaboration? Send a message below or reach out directly."
          />
        </div>

        <div ref={cardsRef} className="mb-20">
          <ContactSection headingAs="h2" />
        </div>

        <div className="pt-12 border-t border-[#e8e6e0] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <div className="text-2xl font-display font-medium text-[#121212]">
              Reviewing my work first?
            </div>
            <p className="text-sm text-[#787773]">
              Jump back to explore projects or download my resume.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/experience-projects"
              className="px-5 py-2.5 rounded-full border border-[#e4e2dc] hover:bg-[#f3f1ec] bg-white text-[#141414] text-xs font-medium transition-colors"
            >
              ← Experience &amp; Projects
            </Link>
            <Link
              href="/tech-stack-resume"
              className="px-5 py-2.5 rounded-full bg-[#141414] hover:bg-[#262626] text-white text-xs font-medium transition-colors"
            >
              Tech Stack &amp; Resume →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
