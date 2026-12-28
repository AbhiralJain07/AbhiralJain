"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Camera } from "lucide-react";
import AboutMetricsGrid from "@/components/AboutMetricsGrid";
import ScrollTypewriter, { TypeSegment } from "@/components/ScrollTypewriter";
import { PROFILE, type Profile } from "@/lib/data";
import { SITE_CONFIG } from "@/lib/site-config";

interface AboutDigitalTwinProps {
  profile: Profile;
}

const DEFAULT_BIO = PROFILE.bio_text;

const HEADING_SEGMENTS: TypeSegment[] = [
  { text: "Turning coursework " },
  { text: "into practical software.", className: "italic font-normal" },
];

const LEADERSHIP_SEGMENTS: TypeSegment[] = [
  { text: "As " },
  { text: "President", className: "text-[#121212] font-medium" },
  {
    text: " (previously Research Team Lead) at EvolVIT, I lead the club's strategic direction, team operations, technical events, and industry collaborations focused on real-world problem-solving.",
  },
];

export default function AboutDigitalTwin({ profile }: AboutDigitalTwinProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const cardRectRef = useRef<DOMRect | null>(null);

  const prefersReducedMotion = useReducedMotion() ?? false;
  const [canHover, setCanHover] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const [activeView, setActiveView] = useState<"twin" | "scenic">("twin");
  const [phaseLabel, setPhaseLabel] = useState("01 / Biography");

  useEffect(() => {
    const hoverMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const desktopMq = window.matchMedia("(min-width: 1024px)");

    const updateHover = () => setCanHover(hoverMq.matches);
    const updateDesktop = () => setIsDesktop(desktopMq.matches);

    updateHover();
    updateDesktop();

    hoverMq.addEventListener("change", updateHover);
    desktopMq.addEventListener("change", updateDesktop);
    return () => {
      hoverMq.removeEventListener("change", updateHover);
      desktopMq.removeEventListener("change", updateDesktop);
    };
  }, []);

  const interactive = canHover && !prefersReducedMotion;
  const isTwin = activeView === "twin";

  const introSegments = useMemo<TypeSegment[]>(
    () => [{ text: profile.bio_text || DEFAULT_BIO }],
    [profile.bio_text]
  );

  // Scroll progress across the sticky runway
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.35,
  });

  useMotionValueEvent(smoothProgress, "change", (v) => {
    const next =
      v < 0.25 ? "01 / Biography" : v < 0.78 ? "Reading..." : "Complete";
    setPhaseLabel((prev) => (prev === next ? prev : next));
  });

  // Simple card tilt (max ±6deg, zero React re-renders)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawHover = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 180, damping: 24, mass: 0.55 });
  const smoothY = useSpring(rawY, { stiffness: 180, damping: 24, mass: 0.55 });
  const smoothHover = useSpring(rawHover, { stiffness: 220, damping: 26, mass: 0.55 });

  useEffect(() => {
    if (!interactive || !isTwin) rawHover.set(0);
    if (!interactive) {
      rawX.set(0);
      rawY.set(0);
    }
  }, [interactive, isTwin, rawHover, rawX, rawY]);

  const handleCardEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || e.pointerType !== "mouse" || !cardRef.current) return;
    cardRectRef.current = cardRef.current.getBoundingClientRect();
    if (isTwin) rawHover.set(1);
  };

  const handleCardMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || e.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRectRef.current ?? cardRef.current.getBoundingClientRect();
    rawX.set(Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5)));
    rawY.set(Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5)));
  };

  const handleCardLeave = () => {
    cardRectRef.current = null;
    rawX.set(0);
    rawY.set(0);
    rawHover.set(0);
  };

  // Smooth simple tilt + subtle depth parallax
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const bgX = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const bgY = useTransform(smoothY, [-0.5, 0.5], [-4, 4]);
  const meX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const meY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);
  const meScale = useTransform(smoothHover, [0, 1], [1, 1.07]);
  const badgeX = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);
  const badgeY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  // Clean scroll entrance for the portrait twin
  const twinRiseY = useTransform(
    smoothProgress,
    [0, 0.3, 1],
    isDesktop ? [180, 0, -18] : [120, 0, -12]
  );
  const twinOpacity = useTransform(smoothProgress, [0, 0.16], [0, 1]);
  const bioBadgeOpacity = useTransform(smoothProgress, [0.22, 0.32], [0, 1]);
  const bioBadgeY = useTransform(smoothProgress, [0.22, 0.32], [12, 0]);

  // Static layout for prefers-reduced-motion
  if (prefersReducedMotion) {
    return (
      <section
        id="about"
        className="w-full py-16 md:py-20 px-6 md:px-14 border-t border-[#e8e6e0] relative z-10 scroll-mt-20 bg-transparent"
      >
        <div className="max-w-[1272px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6 order-2 lg:order-1">
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#f3f1ec] border border-[#e6e4de] text-[11px] uppercase tracking-[0.16em] text-[#5c5b57] font-medium">
                <span>01 / Biography</span>
              </div>
              <ScrollTypewriter
                as="h2"
                segments={HEADING_SEGMENTS}
                progress={smoothProgress}
                start={0}
                end={1}
                reducedMotion
                className="text-3xl sm:text-4xl lg:text-[50px] font-display font-medium leading-[1.03] tracking-[-0.035em] text-[#121212]"
              />
            </div>

            <div className="space-y-4">
              <ScrollTypewriter
                segments={introSegments}
                progress={smoothProgress}
                start={0}
                end={1}
                reducedMotion
                className="text-[#5c5b57] text-[15px] sm:text-base lg:text-[17px] leading-relaxed"
              />
              <ScrollTypewriter
                segments={LEADERSHIP_SEGMENTS}
                progress={smoothProgress}
                start={0}
                end={1}
                reducedMotion
                className="text-[#5c5b57] text-[15px] sm:text-base lg:text-[17px] leading-relaxed"
              />
            </div>

            <AboutMetricsGrid className="pt-2" />
          </div>

          <div className="order-1 lg:order-2 flex items-center justify-center">
            <div className="relative w-full max-w-[540px] h-[380px] sm:h-[460px] lg:h-[520px] rounded-[28px] bg-[#edeae2] border border-[#e6e4de] overflow-hidden shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_26px_54px_-28px_rgba(40,35,25,0.2)]">
              <Image
                src={isTwin ? "/projects/abhiral-orbit.jpg" : "/about/me.png"}
                alt={isTwin ? "" : "Abhiral Jain outdoor field view"}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 540px"
                className={
                  isTwin
                    ? "object-cover object-[50%_28%] blur-[18px] scale-125 brightness-[0.95] saturate-[0.78]"
                    : "object-cover object-center"
                }
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/48 via-[#121212]/10 to-[#fbfaf7]/12" />
              {isTwin && (
                <Image
                  src="/projects/abhiral-orbit-cutout.png"
                  alt="Abhiral Jain"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 520px"
                  className="object-contain object-bottom"
                />
              )}
              <div className="absolute bottom-5 inset-x-5 flex items-center justify-between gap-3 z-20">
                <div className="px-4 py-2 rounded-2xl bg-[#121212]/80 border border-white/15 backdrop-blur-md">
                  <div className="text-sm font-display font-medium text-white leading-tight">
                    Abhiral Jain
                  </div>
                  <div className="text-[11px] text-white/85">
                    {SITE_CONFIG.currentAffiliation.badge}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setActiveView((prev) => (prev === "twin" ? "scenic" : "twin"))
                  }
                  className="px-3.5 py-2 rounded-full bg-[#141414] hover:bg-[#262626] text-white text-xs font-medium flex items-center space-x-1.5 transition-colors shadow-md"
                >
                  <Camera size={12} />
                  <span>{isTwin ? "Field view" : "Portrait"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 w-full h-[220vh] lg:h-[260vh] border-t border-[#e8e6e0] bg-transparent scroll-mt-0"
    >
      <div className="sticky top-0 h-[100svh] min-h-[650px] w-full overflow-x-clip flex items-center justify-center px-5 sm:px-8 lg:px-14 pt-12 pb-12 sm:py-16">
        <div className="relative z-10 max-w-[1272px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8 lg:gap-16 items-center">
          {/* --- SCROLL-SCRUBBED TYPEWRITER BIOGRAPHY --- */}
          <div className="order-2 lg:order-1 w-full space-y-3 sm:space-y-5 lg:space-y-6">
            <div className="space-y-2.5 sm:space-y-3">
              <motion.div
                style={{ opacity: bioBadgeOpacity, y: bioBadgeY }}
                className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#f3f1ec] border border-[#e6e4de] text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] text-[#5c5b57] font-medium will-change-transform"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#141414]" />
                <span>01 / Biography</span>
              </motion.div>

              <ScrollTypewriter
                as="h2"
                segments={HEADING_SEGMENTS}
                progress={smoothProgress}
                start={0.22}
                end={0.36}
                className="text-[28px] sm:text-4xl lg:text-[48px] font-display font-medium leading-[1.04] tracking-[-0.035em] text-[#121212]"
              />
            </div>

            <div className="space-y-2.5 sm:space-y-4">
              <ScrollTypewriter
                segments={introSegments}
                progress={smoothProgress}
                start={0.35}
                end={0.55}
                className="text-[#5c5b57] text-[13.5px] sm:text-[15.5px] lg:text-[17px] leading-[1.52] sm:leading-relaxed"
              />

              <ScrollTypewriter
                segments={LEADERSHIP_SEGMENTS}
                progress={smoothProgress}
                start={0.54}
                end={0.72}
                className="text-[#5c5b57] text-[13.5px] sm:text-[15.5px] lg:text-[17px] leading-[1.52] sm:leading-relaxed"
              />
            </div>

            <div className="pt-0.5 sm:pt-1">
              <AboutMetricsGrid scrollProgress={smoothProgress} />
            </div>
          </div>

          {/* --- SIMPLE, CLEAN PORTRAIT TWIN --- */}
          <div className="order-1 lg:order-2 w-full flex items-center justify-center">
            <motion.div
              style={{
                y: twinRiseY,
                opacity: twinOpacity,
                perspective: interactive ? 1400 : undefined,
              }}
              className="relative w-full max-w-[300px] sm:max-w-[440px] lg:max-w-[540px] h-[230px] sm:h-[360px] lg:h-[520px] will-change-transform"
            >
              <motion.div
                ref={cardRef}
                onPointerEnter={handleCardEnter}
                onPointerMove={handleCardMove}
                onPointerLeave={handleCardLeave}
                style={
                  interactive
                    ? {
                        rotateX,
                        rotateY,
                        transformStyle: "preserve-3d",
                      }
                    : undefined
                }
                className="relative w-full h-full will-change-transform"
              >
                {/* Layer 1: Rounded background frame */}
                <div className="absolute inset-0 rounded-[28px] bg-[#edeae2] border border-[#e6e4de] shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_26px_54px_-28px_rgba(40,35,25,0.22)] overflow-hidden pointer-events-none">
                  <motion.div
                    aria-hidden="true"
                    style={interactive ? { x: bgX, y: bgY } : undefined}
                    className={`absolute inset-0 transition-opacity duration-300 will-change-transform ${
                      isTwin ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <div className="absolute inset-0 scale-[1.22] blur-[18px] brightness-[0.95] saturate-[0.78]">
                      <Image
                        src="/projects/abhiral-orbit.jpg"
                        alt=""
                        fill
                        sizes="(max-width: 640px) 300px, (max-width: 1024px) 440px, 540px"
                        className="object-cover object-[50%_28%]"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/48 via-[#121212]/10 to-[#fbfaf7]/15" />
                  </motion.div>

                  <motion.div
                    aria-hidden={isTwin}
                    style={interactive ? { x: bgX, y: bgY } : undefined}
                    className={`absolute inset-0 transition-opacity duration-300 will-change-transform ${
                      isTwin ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    <div className={interactive ? "absolute inset-0 scale-[1.06]" : "absolute inset-0"}>
                      <Image
                        src="/about/me.png"
                        alt="Abhiral Jain outdoor field view"
                        fill
                        sizes="(max-width: 640px) 300px, (max-width: 1024px) 440px, 540px"
                        className="object-cover object-center"
                      />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#121212]/50 via-[#121212]/12 to-transparent" />
                  </motion.div>
                </div>

                {/* Layer 2: Crisp portrait cutout (gentle hover pop-out above top edge, bottom & sides clipped) */}
                <div
                  aria-hidden={!isTwin}
                  style={{
                    clipPath: "inset(-140px 0px 0px 0px round 0px 0px 28px 28px)",
                  }}
                  className={`absolute inset-0 z-10 pointer-events-none transition-opacity duration-300 ${
                    isTwin ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <motion.div
                    style={
                      interactive
                        ? {
                            x: meX,
                            y: meY,
                            scale: meScale,
                            transformOrigin: "bottom center",
                          }
                        : undefined
                    }
                    className="absolute inset-x-0 -bottom-[8px] h-[99%] will-change-transform"
                  >
                    <Image
                      src="/projects/abhiral-orbit-cutout.png"
                      alt="Abhiral Jain"
                      fill
                      sizes="(max-width: 640px) 280px, (max-width: 1024px) 420px, 520px"
                      className="object-contain object-bottom drop-shadow-[0_14px_24px_rgba(18,18,18,0.18)]"
                      priority
                    />
                  </motion.div>
                </div>

                {/* Layer 3: Name card (WCAG AA) + Field view toggle */}
                <div
                  style={interactive ? { transformStyle: "preserve-3d" } : undefined}
                  className="absolute bottom-3 sm:bottom-5 inset-x-3 sm:inset-x-5 flex items-center justify-between gap-2.5 z-30"
                >
                  <motion.div
                    style={interactive ? { x: badgeX, y: badgeY, z: 36 } : undefined}
                    className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-2xl bg-[#121212]/80 border border-white/15 backdrop-blur-md shadow-[0_8px_24px_-8px_rgba(0,0,0,0.45)] will-change-transform"
                  >
                    <div className="text-xs sm:text-sm font-display font-medium text-white leading-tight">
                      Abhiral Jain
                    </div>
                    <div className="text-[10px] sm:text-[11px] text-white/85">
                      {SITE_CONFIG.currentAffiliation.badge}
                    </div>
                  </motion.div>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveView((prev) => (prev === "twin" ? "scenic" : "twin"))
                    }
                    className="relative px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-[#141414] hover:bg-[#262626] text-white text-[11px] sm:text-xs font-medium flex items-center space-x-1.5 transition-colors shadow-md"
                    title="Switch Photo"
                  >
                    <Camera size={12} />
                    <span>{isTwin ? "Field view" : "Portrait"}</span>
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Minimal bottom scroll progress hairline */}
        <div className="pointer-events-none absolute inset-x-6 lg:inset-x-14 bottom-5 max-w-[1272px] mx-auto flex items-center gap-4 z-20">
          <span className="text-[10.5px] uppercase tracking-[0.18em] text-[#787773] font-medium w-[118px] shrink-0">
            {phaseLabel}
          </span>
          <div className="relative h-[1px] flex-1 bg-[#dedad1] overflow-hidden">
            <motion.div
              style={{ scaleX: smoothProgress, transformOrigin: "left center" }}
              className="absolute inset-0 bg-[#141414] will-change-transform"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
