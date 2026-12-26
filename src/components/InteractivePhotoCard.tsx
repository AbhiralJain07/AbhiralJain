"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Camera, Sparkles } from "lucide-react";

export default function InteractivePhotoCard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const [activePhoto, setActivePhoto] = useState<"scenic" | "studio">("scenic");

  const xToCard = useRef<((value: number) => void) | null>(null);
  const yToCard = useRef<((value: number) => void) | null>(null);

  const xToImage = useRef<((value: number) => void) | null>(null);
  const yToImage = useRef<((value: number) => void) | null>(null);

  const xToGlare = useRef<((value: number) => void) | null>(null);
  const yToGlare = useRef<((value: number) => void) | null>(null);

  useEffect(() => {
    if (!cardRef.current || !imageWrapperRef.current || !glareRef.current) return;

    xToCard.current = gsap.quickTo(cardRef.current, "rotationY", { duration: 0.7, ease: "power2.out" });
    yToCard.current = gsap.quickTo(cardRef.current, "rotationX", { duration: 0.7, ease: "power2.out" });

    xToImage.current = gsap.quickTo(imageWrapperRef.current, "x", { duration: 0.6, ease: "power2.out" });
    yToImage.current = gsap.quickTo(imageWrapperRef.current, "y", { duration: 0.6, ease: "power2.out" });

    xToGlare.current = gsap.quickTo(glareRef.current, "x", { duration: 0.4, ease: "power1.out" });
    yToGlare.current = gsap.quickTo(glareRef.current, "y", { duration: 0.4, ease: "power1.out" });

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const nx = (e.clientX / innerWidth - 0.5) * 2;
      const ny = (e.clientY / innerHeight - 0.5) * 2;

      if (xToCard.current) xToCard.current(nx * 10);
      if (yToCard.current) yToCard.current(-ny * 10);

      if (xToImage.current) xToImage.current(-nx * 14);
      if (yToImage.current) yToImage.current(-ny * 10);

      if (xToGlare.current) xToGlare.current(nx * 100);
      if (yToGlare.current) yToGlare.current(ny * 100);
    };

    window.addEventListener("mousemove", handleMouseMove);

    const handleTouchMove = (e: TouchEvent) => {
      if (!e.touches[0]) return;
      const touch = e.touches[0];
      const { innerWidth, innerHeight } = window;
      const nx = (touch.clientX / innerWidth - 0.5) * 2;
      const ny = (touch.clientY / innerHeight - 0.5) * 2;

      if (xToCard.current) xToCard.current(nx * 8);
      if (yToCard.current) yToCard.current(-ny * 8);
      if (xToImage.current) xToImage.current(-nx * 10);
      if (yToImage.current) yToImage.current(-ny * 8);
    };
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[380px] sm:h-[460px] lg:h-[530px] flex items-center justify-center perspective-[1400px] select-none"
    >
      {/* 3D Parallax Card */}
      <div
        ref={cardRef}
        className="group relative w-full h-full transform-style-3d rounded-3xl bg-gradient-to-b from-[#16161b]/95 via-[#101013]/95 to-[#0b0b0d]/95 border border-borderDark/90 hover:border-accent/50 shadow-[0_25px_60px_rgba(0,0,0,0.85)] hover:shadow-[0_25px_60px_rgba(0,229,255,0.12)] transition-colors duration-500 overflow-hidden"
      >
        {/* Inner Image Wrapper with Parallax Shift */}
        <div
          ref={imageWrapperRef}
          className="absolute inset-0 z-10 pointer-events-none transform-style-3d flex items-center justify-center overflow-hidden rounded-3xl"
          style={{ transform: "translateZ(10px)" }}
        >
          {activePhoto === "scenic" ? (
            <div className="relative w-full h-full">
              <Image
                src="/projects/abhiral2.jpeg"
                alt="Abhiral Jain Portrait"
                fill
                sizes="(max-width: 640px) 340px, (max-width: 1024px) 480px, 560px"
                priority
                className="object-cover object-top sm:object-center filter contrast-[1.04] brightness-[1.02] drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)]"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0b0b0d] via-[#0b0b0d]/50 to-transparent pointer-events-none" />
            </div>
          ) : (
            <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-b from-[#141418] via-[#0e0e11] to-[#09090b] pt-12 pb-4 px-4">
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src="/projects/abhiral1.jpeg"
                  alt="Abhiral Jain Studio Portrait"
                  fill
                  sizes="(max-width: 640px) 340px, (max-width: 1024px) 480px, 560px"
                  priority
                  className="object-contain object-center filter contrast-[1.05] brightness-[1.02] drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)]"
                />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#09090b] to-transparent pointer-events-none" />
              </div>
            </div>
          )}
          <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10 pointer-events-none" />
        </div>

        {/* Dynamic Specular Glare */}
        <div
          ref={glareRef}
          className="pointer-events-none absolute -inset-full z-20 opacity-20 group-hover:opacity-35 transition-opacity duration-500 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.18)_0%,rgba(0,229,255,0.05)_35%,transparent_60%)]"
          style={{ transform: "translateZ(30px)" }}
        />

        {/* Bottom Information & Photo Switcher */}
        <div 
          className="absolute bottom-5 inset-x-5 flex items-center justify-between z-30 transform-style-3d"
          style={{ transform: "translateZ(35px)" }}
        >
          {/* Persona Tag */}
          <div className="pointer-events-none px-3.5 py-1.5 rounded-xl bg-black/75 border border-white/10 backdrop-blur-md flex flex-col space-y-0.5">
            <div className="text-xs font-display font-bold text-[#f5f5f7] tracking-wider uppercase flex items-center space-x-1.5">
              <span>Abhiral Jain</span>
              <Sparkles size={11} className="text-accent" />
            </div>
            <div className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest">
              AI/ML &amp; Systems Lead
            </div>
          </div>

          {/* Photo Switcher Button */}
          <button
            type="button"
            onClick={() => setActivePhoto((prev) => (prev === "scenic" ? "studio" : "scenic"))}
            className="pointer-events-auto px-3 py-1.5 rounded-xl bg-[#121216]/90 border border-accent/40 hover:border-accent text-accent hover:text-white text-[10px] font-mono uppercase tracking-wider flex items-center space-x-1.5 backdrop-blur-md hover:bg-accent/20 transition-all duration-300 shadow-lg cursor-pointer"
            title="Switch Photo View"
          >
            <Camera size={12} />
            <span>{activePhoto === "scenic" ? "Studio View" : "Field View"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
