"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  MotionValue,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { DEFAULT_METRICS, MetricItem } from "@/components/MetricsGrid";

interface GlassStatCardProps {
  item: MetricItem;
  index: number;
  interactive: boolean;
  prefersReducedMotion: boolean;
  scrollProgress?: MotionValue<number>;
}

const MAX_TILT_DEG = 6;
const SPRING_CONFIG = { stiffness: 260, damping: 24, mass: 0.5 };
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function ScrollLinkedWrapper({
  scrollProgress,
  index,
  interactive,
  children,
}: {
  scrollProgress: MotionValue<number>;
  index: number;
  interactive: boolean;
  children: React.ReactNode;
}) {
  const start = 0.72 + index * 0.035;
  const end = start + 0.12;

  const opacity = useTransform(scrollProgress, [start, end], [0, 1]);
  const y = useTransform(scrollProgress, [start, end], [30, 0]);
  const rotateX = useTransform(scrollProgress, [start, end], [24, 0]);
  const scale = useTransform(scrollProgress, [start, end], [0.92, 1]);

  return (
    <motion.div
      style={{
        opacity,
        y,
        rotateX,
        scale,
        perspective: interactive ? 900 : undefined,
        transformOrigin: "bottom center",
      }}
      className="h-full will-change-transform"
    >
      {children}
    </motion.div>
  );
}

function GlassStatCard({
  item,
  index,
  interactive,
  prefersReducedMotion,
  scrollProgress,
}: GlassStatCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawSheenOpacity = useMotionValue(0);

  const smoothX = useSpring(rawX, SPRING_CONFIG);
  const smoothY = useSpring(rawY, SPRING_CONFIG);
  const sheenOpacity = useSpring(rawSheenOpacity, {
    stiffness: 220,
    damping: 26,
    mass: 0.4,
  });

  // Tilt card face normal towards the cursor (max ±6deg)
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-MAX_TILT_DEG, MAX_TILT_DEG]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [MAX_TILT_DEG, -MAX_TILT_DEG]);

  // Move the sheen layer via transform only (GPU-composited, no paint thrash)
  const sheenX = useTransform(smoothX, [-0.5, 0.5], ["-28%", "28%"]);
  const sheenY = useTransform(smoothY, [-0.5, 0.5], ["-28%", "28%"]);

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || e.pointerType !== "mouse" || !cardRef.current) return;
    rectRef.current = cardRef.current.getBoundingClientRect();
    rawSheenOpacity.set(1);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || e.pointerType !== "mouse" || !cardRef.current) return;
    const rect = rectRef.current ?? cardRef.current.getBoundingClientRect();
    const nx = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
    const ny = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
    rawX.set(nx);
    rawY.set(ny);
  };

  const handlePointerLeave = () => {
    rectRef.current = null;
    rawX.set(0);
    rawY.set(0);
    rawSheenOpacity.set(0);
  };

  const Icon = item.icon;

  const innerCard = (
    <motion.div
      ref={cardRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        interactive
          ? {
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      className="relative h-full p-3 sm:p-4 rounded-2xl will-change-transform"
    >
      {/* Clipped glass layer & soft pointer-following light sweep (separate from preserve-3d so backdrop-filter & overflow-hidden do not flatten translateZ) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none bg-[#fdfdfc]/75 backdrop-blur-md border border-[#e6e4de]/90 shadow-[0_1px_0_rgba(255,255,255,0.95)_inset,0_16px_36px_-22px_rgba(40,35,25,0.16)]"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/10 to-transparent" />
        {interactive && (
          <motion.div
            style={{ x: sheenX, y: sheenY, opacity: sheenOpacity }}
            className="absolute -left-[55%] -top-[55%] w-[210%] h-[210%] will-change-transform"
          >
            <div
              className="w-full h-full"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0.22) 28%, transparent 58%)",
              }}
            />
          </motion.div>
        )}
      </div>

      {/* Content layer with subtle Z separation on pointer devices */}
      <div
        className="relative"
        style={interactive ? { transformStyle: "preserve-3d" } : undefined}
      >
        {Icon && (
          <div
            className="mb-1.5 sm:mb-2 text-[#141414] will-change-transform"
            style={interactive ? { transform: "translateZ(20px)" } : undefined}
          >
            <Icon size={16} />
          </div>
        )}
        <div
          className="text-lg sm:text-2xl font-display font-medium tracking-[-0.03em] text-[#121212] will-change-transform"
          style={interactive ? { transform: "translateZ(14px)" } : undefined}
        >
          {item.value}
        </div>
        <div className="text-[10.5px] sm:text-[11px] text-[#787773] leading-snug mt-0.5">
          {item.label}
        </div>
      </div>
    </motion.div>
  );

  if (scrollProgress && !prefersReducedMotion) {
    return (
      <ScrollLinkedWrapper
        scrollProgress={scrollProgress}
        index={index}
        interactive={interactive}
      >
        {innerCard}
      </ScrollLinkedWrapper>
    );
  }

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.5, delay: index * 0.08, ease: EASE_OUT }
      }
      style={{ perspective: interactive ? 900 : undefined }}
      className="h-full"
    >
      {innerCard}
    </motion.div>
  );
}

interface AboutMetricsGridProps {
  metrics?: MetricItem[];
  className?: string;
  scrollProgress?: MotionValue<number>;
}

export default function AboutMetricsGrid({
  metrics = DEFAULT_METRICS,
  className,
  scrollProgress,
}: AboutMetricsGridProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const interactive = canHover && !prefersReducedMotion;

  return (
    <div className={cn("grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3", className)}>
      {metrics.map((item, idx) => (
        <GlassStatCard
          key={item.id || idx}
          item={item}
          index={idx}
          interactive={interactive}
          prefersReducedMotion={prefersReducedMotion}
          scrollProgress={scrollProgress}
        />
      ))}
    </div>
  );
}
