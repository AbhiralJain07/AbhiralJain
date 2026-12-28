"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { OrbitHero } from "@/components/ui/orbit-cards-hero";
import LogoCloudMarquee from "@/components/ui/logo-cloud-marquee";
import ParticlePortraitScroll from "@/components/ParticlePortraitScroll";
import AboutDigitalTwin from "@/components/AboutDigitalTwin";
import SectionHeader from "@/components/SectionHeader";
import DepthExperience from "@/components/DepthExperience";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import ResumeCard from "@/components/ResumeCard";
import ContactSection from "@/components/ContactSection";
import {
  getExperiences,
  getProfile,
  getProjects,
  type Experience,
  type Profile,
  type Project,
} from "@/lib/data";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/site-config";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const HOME_NAV_ITEMS = NAV_LINKS.map((item) => ({
  label: item.label,
  href: `#${item.sectionId}`,
  active: item.sectionId === "top",
}));

export default function Home() {
  const [profile, setProfile] = useState<Profile>({
    bio_text: "",
    availability_status: true,
  });
  const [experiences] = useState<Experience[]>(() => getExperiences());
  const [projects, setProjects] = useState<Project[]>([]);

  const pageRef = useRef<HTMLElement>(null);
  const resumeRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setProfile(getProfile());
    setProjects(getProjects());
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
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
    }, pageRef);

    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [experiences.length]);

  return (
    <main
      ref={pageRef}
      className="relative min-h-screen bg-transparent text-[#121212] selection:bg-[#141414] selection:text-[#fbfaf7]"
    >
      {/* --- SECTION 1: ORBIT CARDS HERO --- */}
      <div id="top" data-pose className="w-full relative z-10 scroll-mt-0">
        <OrbitHero
          brand={SITE_CONFIG.brand}
          navItems={HOME_NAV_ITEMS}
          topCtaLabel="Resume"
          topCtaHref={SITE_CONFIG.resume.path}
          titleLine1={SITE_CONFIG.name}
          titleLine2={SITE_CONFIG.role}
          subtitle={SITE_CONFIG.hero.subtitle}
          primaryCta="View my work"
          primaryCtaHref="#projects"
          secondaryCta="Resume PDF"
          secondaryCtaHref={SITE_CONFIG.resume.path}
          portraitSrc={SITE_CONFIG.portrait.cutout}
          portraitAlt={SITE_CONFIG.name}
          badgeText={SITE_CONFIG.hero.badgeText}
          leftCardTitle={SITE_CONFIG.hero.leftCardTitle}
          leftCardBody={SITE_CONFIG.hero.leftCardBody}
          rightCardTitle={SITE_CONFIG.hero.rightCardTitle}
          rightCardBody={SITE_CONFIG.hero.rightCardBody}
          bottomLeftText={
            profile.availability_status
              ? SITE_CONFIG.availability.heroOpen
              : SITE_CONFIG.availability.heroBusy
          }
          bottomRightText={SITE_CONFIG.hero.bottomRightText}
          ringSeconds={46}
        />
      </div>

      {/* --- SECTION 2: SCROLL-DRIVEN PARALLAX PARTICLE PORTRAIT --- */}
      <ParticlePortraitScroll />

      {/* --- SECTION 3: ABOUT / IMMERSIVE 3D DIGITAL TWIN --- */}
      <AboutDigitalTwin profile={profile} />

      {/* --- SECTION 4: EXPERIENCE (Depth Flight 3D Scroll) --- */}
      <section
        id="experience"
        className="w-full border-t border-[#e8e6e0] relative z-10 scroll-mt-0 bg-transparent pt-16 md:pt-20"
      >
        <div className="max-w-[1272px] mx-auto px-6 md:px-14 pb-8">
          <SectionHeader
            badge="02 / Career & Leadership"
            title={
              <h2 className="text-3xl sm:text-4xl md:text-[46px] font-display font-medium leading-[1.02] tracking-[-0.035em] text-[#121212]">
                Work <span className="italic font-normal">experience.</span>
              </h2>
            }
            subtitle="Software engineering internships and student technical leadership."
          />
        </div>
        <DepthExperience items={experiences} />
      </section>

      {/* --- SECTION 5: FEATURED PROJECTS (3D Cards Rotate Slider) --- */}
      <section
        id="projects"
        className="w-full border-t border-[#e8e6e0] relative z-10 scroll-mt-0 bg-transparent"
      >
        <ProjectsShowcase
          projects={projects}
          badge="03 / Selected Projects"
          resetKeyPrefix="proj"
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
        className="w-full py-16 md:py-20 px-6 md:px-14 border-t border-[#e8e6e0] relative z-10 scroll-mt-20 bg-transparent"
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
            subtitle={`Verified qualifications, education at ${SITE_CONFIG.education.institution}, project history, and core competencies formatted for technical evaluations.`}
          />

          <ResumeCard />
        </div>
      </section>

      {/* --- SECTION 8: CONTACT --- */}
      <section
        id="contact"
        ref={contactRef}
        className="w-full py-16 md:py-20 px-6 md:px-14 border-t border-[#e8e6e0] relative z-10 scroll-mt-20 bg-transparent"
      >
        <div className="max-w-[1272px] mx-auto">
          <div className="max-w-3xl mb-14">
            <SectionHeader
              badge="06 / Communications"
              title={
                <h2 className="text-5xl sm:text-6xl md:text-[68px] font-display font-medium leading-[0.96] tracking-[-0.04em] text-[#121212]">
                  Let&apos;s build something{" "}
                  <span className="italic font-normal block sm:inline">
                    useful together.
                  </span>
                </h2>
              }
              subtitle="Have a project inquiry, software engineering role, or research collaboration? Send a message below or reach out directly."
            />
          </div>

          <ContactSection headingAs="h3" />
        </div>
      </section>
    </main>
  );
}
