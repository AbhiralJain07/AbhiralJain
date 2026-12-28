"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Camera } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

const MAX_TILT_DEG = 6;
const TILT_SPRING = { stiffness: 180, damping: 24, mass: 0.6 };
const POP_SPRING = { stiffness: 220, damping: 26, mass: 0.6 };

export default function InteractivePhotoCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const [activePhoto, setActivePhoto] = useState<"scenic" | "portrait">("portrait");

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
  const isPortrait = activePhoto === "portrait";

  // Normalized pointer coordinates in [-0.5, 0.5] (no React re-renders on move)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawHover = useMotionValue(0);

  const smoothX = useSpring(rawX, TILT_SPRING);
  const smoothY = useSpring(rawY, TILT_SPRING);
  const smoothHover = useSpring(rawHover, POP_SPRING);

  // Reset hover lift when switching to Field view or disabling interactivity
  useEffect(() => {
    if (!interactive || !isPortrait) {
      rawHover.set(0);
    }
    if (!interactive) {
      rawX.set(0);
      rawY.set(0);
    }
  }, [interactive, isPortrait, rawHover, rawX, rawY]);

  // Card tilt: max ±6deg towards cursor
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-MAX_TILT_DEG, MAX_TILT_DEG]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [MAX_TILT_DEG, -MAX_TILT_DEG]);

  // Layered depth parallax: background least → cutout more → name card most
  const bgX = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const bgY = useTransform(smoothY, [-0.5, 0.5], [-4, 4]);

  const meX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const meY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);
  const meScale = useTransform(smoothHover, [0, 1], [1, 1.08]);

  const nameCardX = useTransform(smoothX, [-0.5, 0.5], [-22, 22]);
  const nameCardY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || e.pointerType !== "mouse" || !cardRef.current) return;
    rectRef.current = cardRef.current.getBoundingClientRect();
    if (isPortrait) {
      rawHover.set(1);
    }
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
    rawHover.set(0);
  };

  return (
    <div
      style={{ perspective: interactive ? 1400 : undefined }}
      className="relative w-full h-[400px] sm:h-[470px] lg:h-[520px] flex items-center justify-center select-none"
    >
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
        className="relative w-full h-full will-change-transform"
      >
        {/* Layer 1: Rounded frame + background (moves least) */}
        <div className="absolute inset-0 rounded-[28px] bg-[#edeae2] border border-[#e6e4de] shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_26px_54px_-28px_rgba(40,35,25,0.22)] overflow-hidden pointer-events-none">
          {/* Portrait backdrop: softly blurred so cutout separates cleanly with zero double-silhouette */}
          <motion.div
            aria-hidden="true"
            style={interactive ? { x: bgX, y: bgY } : undefined}
            className={`absolute inset-0 transition-opacity duration-300 will-change-transform ${
              isPortrait ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="absolute inset-0 scale-[1.22] blur-[18px] brightness-[0.94] saturate-[0.78]">
              <Image
                src="/projects/abhiral-orbit.jpg"
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 560px"
                className="object-cover object-[50%_28%]"
                priority={false}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/50 via-[#121212]/10 to-[#fbfaf7]/15" />
          </motion.div>

          {/* Field view photo */}
          <motion.div
            aria-hidden={isPortrait}
            style={interactive ? { x: bgX, y: bgY } : undefined}
            className={`absolute inset-0 transition-opacity duration-300 will-change-transform ${
              isPortrait ? "opacity-0" : "opacity-100"
            }`}
          >
            <div className={interactive ? "absolute inset-0 scale-[1.06]" : "absolute inset-0"}>
              <Image
                src="/about/me.png"
                alt="Abhiral Jain outdoor field view"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 560px"
                className="object-cover object-center"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#121212]/50 via-[#121212]/15 to-transparent" />
          </motion.div>
        </div>

        {/* Layer 2: Transparent portrait cutout (moves more; rises above top edge on hover, clipped at bottom & sides) */}
        <div
          aria-hidden={!isPortrait}
          style={{
            clipPath: "inset(-160px 0px 0px 0px round 0px 0px 28px 28px)",
          }}
          className={`absolute inset-0 z-10 pointer-events-none transition-opacity duration-300 ${
            isPortrait ? "opacity-100" : "opacity-0"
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
            className="absolute inset-x-0 -bottom-[10px] h-[99%] will-change-transform"
          >
            <Image
              src="/projects/abhiral-orbit-cutout.png"
              alt="Abhiral Jain Portrait"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 520px"
              className="object-contain object-bottom drop-shadow-[0_12px_20px_rgba(18,18,18,0.16)]"
            />
          </motion.div>
        </div>

        {/* Layer 3: Name card (moves most + floats via translateZ) & Field view toggle */}
        <div
          style={interactive ? { transformStyle: "preserve-3d" } : undefined}
          className="absolute bottom-5 inset-x-5 flex items-center justify-between gap-3 z-30"
        >
          <motion.div
            style={
              interactive
                ? {
                    x: nameCardX,
                    y: nameCardY,
                    z: 36,
                  }
                : undefined
            }
            className="px-4 py-2 rounded-2xl bg-[#121212]/80 border border-white/15 backdrop-blur-md shadow-[0_8px_24px_-8px_rgba(0,0,0,0.45)] will-change-transform"
          >
            <div className="text-sm font-display font-medium text-white leading-tight">
              Abhiral Jain
            </div>
            <div className="text-[11px] text-white/85">
              {SITE_CONFIG.currentAffiliation.badge}
            </div>
          </motion.div>

          <button
            type="button"
            onClick={() => setActivePhoto((prev) => (prev === "portrait" ? "scenic" : "portrait"))}
            className="relative px-3.5 py-2 rounded-full bg-[#141414] hover:bg-[#262626] text-white text-xs font-medium flex items-center space-x-1.5 transition-colors shadow-md"
            title="Switch Photo"
          >
            <Camera size={12} />
            <span>{isPortrait ? "Field view" : "Portrait"}</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
