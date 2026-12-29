"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import type { Experience } from "@/lib/data";
import { cn } from "@/lib/utils";

export interface DepthExperienceProps {
  items: Experience[];
  className?: string;
}

const PERSPECTIVE_PX = 1600;

// Hold flat at the front for 40% of each step (0.2 before + 0.2 after the integer stop).
const HOLD_HALF = 0.2;
const TRANSITION_WIDTH = 1 - HOLD_HALF * 2;

const HIDE_OPACITY_THRESHOLD = 0.005;

function smoothstep(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped * clamped * (3 - 2 * clamped);
}

/**
 * Maps normalized scroll progress [0, 1] to a continuous card index in [0, count - 1],
 * pausing at each integer index for 40% of a step and easing between stops with smoothstep.
 */
function getSteppedActive(progress: number, count: number): number {
  if (count <= 1) return 0;
  const maxStep = count - 1;
  const raw = Math.max(0, Math.min(maxStep, progress * maxStep));
  const base = Math.floor(raw);
  if (base >= maxStep) return maxStep;
  const frac = raw - base;
  if (frac <= HOLD_HALF) return base;
  if (frac >= 1 - HOLD_HALF) return base + 1;
  return base + smoothstep((frac - HOLD_HALF) / TRANSITION_WIDTH);
}

function getCardOpacity(delta: number): number {
  if (delta >= 0) {
    return Math.max(0, 1 - delta * 0.3);
  }
  return Math.max(0, 1 + delta);
}

function formatCounter(index: number, total: number): string {
  const current = String(index + 1).padStart(2, "0");
  const count = String(total).padStart(2, "0");
  return `${current} / ${count}`;
}

interface ExperiencePanelProps {
  item: Experience;
  index: number;
  total: number;
  className?: string;
}

function ExperiencePanel({ item, index, total, className }: ExperiencePanelProps) {
  return (
    <article
      className={cn(
        "flex w-full max-w-[480px] lg:max-w-[500px] flex-col rounded-2xl sm:rounded-3xl border border-[#e6e5df] bg-white p-5 sm:p-6 md:p-7 text-[#141412] shadow-[0_32px_72px_-20px_rgba(20,20,18,0.16),0_12px_28px_-14px_rgba(20,20,18,0.08)]",
        className
      )}
    >
      {/* 1. Type, period, and 01 / 03 counter */}
      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1.5 pb-3 sm:pb-4">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] sm:text-[11.5px] leading-tight">
          <span className="rounded-full border border-[#e6e5df] bg-[#fafaf7] px-2.5 py-0.5 font-sans font-medium text-[#141412]">
            {item.type}
          </span>
          <span className="font-sans text-[#64635e]">{item.period}</span>
        </div>
        <span className="shrink-0 font-sans text-[11px] sm:text-[11.5px] font-medium tabular-nums tracking-[0.06em] text-[#64635e]">
          {formatCounter(index, total)}
        </span>
      </div>

      {/* 2. Role */}
      <h3 className="font-display text-[21px] sm:text-[25px] md:text-[27px] font-medium leading-[1.12] tracking-[-0.02em] text-[#141412] break-words">
        {item.role}
      </h3>

      {/* 3. Organization */}
      <p className="mt-1.5 font-sans text-[13px] sm:text-[13.5px] font-medium leading-snug text-[#141412]/80 break-words">
        {item.organization}
      </p>

      {/* 4. Description */}
      <p className="mt-3 sm:mt-3.5 font-sans text-[12.5px] sm:text-[13px] leading-[1.5] sm:leading-[1.52] text-[#64635e]">
        {item.description}
      </p>

      {/* 5. Bullet highlights */}
      {item.highlights.length > 0 && (
        <ul className="mt-3.5 sm:mt-4 space-y-1.5 border-l border-[#e6e5df] pl-3 sm:pl-3.5 font-sans text-[12px] sm:text-[12.5px] leading-[1.45] text-[#64635e]">
          {item.highlights.map((highlight, hIdx) => (
            <li key={hIdx} className="flex items-start gap-2">
              <span
                aria-hidden="true"
                className="mt-[0.48em] h-1 w-1 shrink-0 rounded-full bg-[#141412]"
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      )}

      {/* 6. Technology pills pinned to bottom */}
      {item.technologies.length > 0 && (
        <div className="mt-auto pt-4 sm:pt-5">
          <div className="flex flex-wrap gap-1.5 border-t border-[#e6e5df] pt-3.5 sm:pt-4">
            {item.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[#e6e5df] bg-[#fafaf7] px-2.5 py-0.5 font-sans text-[10.5px] sm:text-[11px] font-medium text-[#64635e]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}

interface DepthCardProps {
  item: Experience;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}

function DepthCard({ item, index, total, scrollYProgress }: DepthCardProps) {
  const transform = useTransform(scrollYProgress, (p) => {
    const delta = index - getSteppedActive(p, total);

    if (Math.abs(delta) < 0.0001) {
      return "none";
    }

    if (delta > 0) {
      const x = delta * 100;
      const y = delta * -36;
      const z = delta * -520;
      const rotateY = delta * -10;
      return `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateY(${rotateY.toFixed(2)}deg)`;
    }

    const past = -delta;
    const xVw = past * -55;
    const y = past * -60;
    const z = past * 200;
    const rotateY = past * 45;
    return `translate3d(${xVw.toFixed(2)}vw, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateY(${rotateY.toFixed(2)}deg)`;
  });

  const opacity = useTransform(scrollYProgress, (p) => {
    const delta = index - getSteppedActive(p, total);
    return getCardOpacity(delta);
  });

  const visibility = useTransform(opacity, (o) =>
    o <= HIDE_OPACITY_THRESHOLD ? "hidden" : "visible"
  );

  const pointerEvents = useTransform(opacity, (o) =>
    o <= HIDE_OPACITY_THRESHOLD ? "none" : "auto"
  );

  return (
    <motion.div
      style={{
        transform,
        opacity,
        visibility,
        pointerEvents,
        zIndex: total - index,
        transformOrigin: "center center",
        backfaceVisibility: "hidden",
        willChange: "transform, opacity",
      }}
      className="col-start-1 row-start-1 flex w-full max-w-[480px] lg:max-w-[500px] justify-center"
    >
      <ExperiencePanel
        item={item}
        index={index}
        total={total}
        className="h-full max-h-[calc(100svh-120px)] overflow-y-auto"
      />
    </motion.div>
  );
}

interface DepthFlightStageProps {
  items: Experience[];
  className?: string;
}

function DepthFlightStage({ items, className }: DepthFlightStageProps) {
  const outerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start start", "end end"],
  });

  const progressScaleX = useTransform(
    scrollYProgress,
    [0, 1],
    [items.length <= 1 ? 1 : 0, 1]
  );

  return (
    <section
      ref={outerRef}
      aria-label="Work experience"
      className={cn("relative w-full bg-transparent", className)}
      style={{ height: `${items.length * 100}vh` }}
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-center overflow-hidden bg-transparent px-5 sm:px-6 md:px-10 pt-20 pb-8 md:pt-24 md:pb-10">
        <div
          className="relative flex w-full flex-1 min-h-0 items-center justify-center"
          style={{ perspective: `${PERSPECTIVE_PX}px` }}
        >
          <div
            className="grid w-full max-w-[480px] lg:max-w-[500px] place-items-stretch"
            style={{ transformStyle: "preserve-3d" }}
          >
            {items.map((item, index) => (
              <DepthCard
                key={item.id}
                item={item}
                index={index}
                total={items.length}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] w-full bg-[#e6e5df]"
        >
          <motion.div
            style={{ scaleX: progressScaleX, willChange: "transform" }}
            className="h-full w-full origin-left bg-[#141412]"
          />
        </div>
      </div>
    </section>
  );
}

export function DepthExperience({ items, className }: DepthExperienceProps) {
  // Always start false so SSR and initial hydration render the plain vertical list.
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    const widthQuery = window.matchMedia("(min-width: 768px)");
    const heightQuery = window.matchMedia("(min-height: 640px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setEnable3D(widthQuery.matches && heightQuery.matches && !motionQuery.matches);
    };

    update();
    widthQuery.addEventListener("change", update);
    heightQuery.addEventListener("change", update);
    motionQuery.addEventListener("change", update);

    return () => {
      widthQuery.removeEventListener("change", update);
      heightQuery.removeEventListener("change", update);
      motionQuery.removeEventListener("change", update);
    };
  }, []);

  if (items.length === 0) {
    return null;
  }

  if (!enable3D) {
    return (
      <section
        aria-label="Work experience"
        className={cn("w-full bg-transparent px-5 sm:px-6 pt-3 pb-14 md:py-16", className)}
      >
        <div className="mx-auto flex w-full max-w-[500px] flex-col gap-5 sm:gap-6">
          {items.map((item, index) => (
            <ExperiencePanel
              key={item.id}
              item={item}
              index={index}
              total={items.length}
            />
          ))}
        </div>
      </section>
    );
  }

  return <DepthFlightStage items={items} className={className} />;
}

export default DepthExperience;
