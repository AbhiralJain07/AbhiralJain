"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";

export default function HeroParallax() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  // GSAP quickTo references for ultra-smooth 60fps tracking
  const xToCard = useRef<((value: number) => void) | null>(null);
  const yToCard = useRef<((value: number) => void) | null>(null);

  const xToImage = useRef<((value: number) => void) | null>(null);
  const yToImage = useRef<((value: number) => void) | null>(null);

  useEffect(() => {
    if (!cardRef.current || !containerRef.current || !imageRef.current) return;

    // Tilt rotation quickTo interpolators
    xToCard.current = gsap.quickTo(cardRef.current, "rotationY", { duration: 0.6, ease: "power3.out" });
    yToCard.current = gsap.quickTo(cardRef.current, "rotationX", { duration: 0.6, ease: "power3.out" });

    // Parallax image shifting quickTo interpolators
    xToImage.current = gsap.quickTo(imageRef.current, "x", { duration: 0.5, ease: "power2.out" });
    yToImage.current = gsap.quickTo(imageRef.current, "y", { duration: 0.5, ease: "power2.out" });
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || !cardRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Mouse coordinates relative to card center (-0.5 to 0.5)
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;

    // Apply smooth 3D tilt
    if (xToCard.current) xToCard.current(mouseX * 14);
    if (yToCard.current) yToCard.current(-mouseY * 14);

    // Shift foreground portrait slightly in mouse direction for natural pop
    if (xToImage.current) xToImage.current(mouseX * 10);
    if (yToImage.current) yToImage.current(mouseY * 8);
  };

  const handleMouseEnter = () => {
    gsap.to(imageRef.current, {
      scale: 1.02,
      duration: 0.5,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    if (xToCard.current) xToCard.current(0);
    if (yToCard.current) yToCard.current(0);
    if (xToImage.current) xToImage.current(0);
    if (yToImage.current) yToImage.current(0);

    gsap.to(imageRef.current, {
      scale: 1,
      duration: 0.6,
      ease: "power3.out",
    });
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!containerRef.current || !cardRef.current || !e.touches[0]) return;
    const touch = e.touches[0];
    const rect = containerRef.current.getBoundingClientRect();
    const mouseX = (touch.clientX - rect.left) / rect.width - 0.5;
    const mouseY = (touch.clientY - rect.top) / rect.height - 0.5;

    if (xToCard.current) xToCard.current(mouseX * 10);
    if (yToCard.current) yToCard.current(-mouseY * 10);
    if (xToImage.current) xToImage.current(mouseX * 8);
    if (yToImage.current) yToImage.current(mouseY * 6);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseLeave}
      className="relative w-full max-w-[420px] sm:max-w-[460px] h-[460px] sm:h-[520px] lg:h-[550px] mx-auto flex items-center justify-center cursor-pointer perspective-[1200px] select-none"
    >
      {/* 3D Parallax Tilt Card */}
      <div
        ref={cardRef}
        className="group w-full h-full transform-style-3d relative rounded-3xl bg-gradient-to-b from-[#141418]/95 via-[#0e0e11]/95 to-[#09090b]/98 border border-borderDark/80 hover:border-accent/40 shadow-[0_20px_50px_rgba(0,0,0,0.85)] hover:shadow-[0_20px_50px_rgba(0,229,255,0.12)] transition-colors duration-500 overflow-hidden"
      >
        {/* Subtle Ambient Cyan Aura Glow & Rim Backlight */}
        <div 
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 transform-style-3d"
          style={{ transform: "translateZ(-30px)" }}
        >
          <div className="w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,229,255,0.14)_0%,rgba(0,229,255,0.02)_50%,transparent_70%)]" />
        </div>

        {/* Foreground Portrait */}
        <div
          ref={imageRef}
          className="absolute inset-0 pt-8 pb-3 px-3 z-20 pointer-events-none transform-style-3d flex items-center justify-center"
          style={{ transform: "translateZ(25px)" }}
        >
          <div className="relative w-full h-full flex items-center justify-center">
            <Image
              src="/projects/abhiral1.jpeg"
              alt="Abhiral Jain Portrait"
              fill
              sizes="(max-width: 640px) 320px, (max-width: 1024px) 440px, 480px"
              priority
              className="object-contain object-center filter contrast-[1.04] brightness-[1.02] drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)]"
            />
            {/* Subtle soft gradient fade at the base */}
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#09090b] via-[#09090b]/60 to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}
