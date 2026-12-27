"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Camera } from "lucide-react";

export default function InteractivePhotoCard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);

  const [activePhoto, setActivePhoto] = useState<"scenic" | "portrait">("portrait");

  const xToCard = useRef<((value: number) => void) | null>(null);
  const yToCard = useRef<((value: number) => void) | null>(null);
  const xToImage = useRef<((value: number) => void) | null>(null);
  const yToImage = useRef<((value: number) => void) | null>(null);

  useEffect(() => {
    if (!cardRef.current || !imageWrapperRef.current) return;

    xToCard.current = gsap.quickTo(cardRef.current, "rotationY", { duration: 0.7, ease: "power2.out" });
    yToCard.current = gsap.quickTo(cardRef.current, "rotationX", { duration: 0.7, ease: "power2.out" });
    xToImage.current = gsap.quickTo(imageWrapperRef.current, "x", { duration: 0.6, ease: "power2.out" });
    yToImage.current = gsap.quickTo(imageWrapperRef.current, "y", { duration: 0.6, ease: "power2.out" });

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const nx = (e.clientX / innerWidth - 0.5) * 2;
      const ny = (e.clientY / innerHeight - 0.5) * 2;

      xToCard.current?.(nx * 6);
      yToCard.current?.(-ny * 6);
      xToImage.current?.(-nx * 8);
      yToImage.current?.(-ny * 6);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[400px] sm:h-[470px] lg:h-[520px] flex items-center justify-center perspective-[1400px] select-none"
    >
      <div
        ref={cardRef}
        className="group relative w-full h-full transform-style-3d rounded-[28px] bg-[#fdfdfc] border border-[#e6e4de] shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_26px_54px_-28px_rgba(40,35,25,0.22)] overflow-hidden"
      >
        <div
          ref={imageWrapperRef}
          className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center overflow-hidden rounded-[28px]"
        >
          <Image
            src={activePhoto === "portrait" ? "/projects/abhiral-orbit.jpg" : "/projects/abhiral2.jpeg"}
            alt="Abhiral Jain Portrait"
            fill
            sizes="(max-width: 640px) 340px, (max-width: 1024px) 480px, 560px"
            className={`object-cover ${activePhoto === "portrait" ? "object-[50%_28%]" : "object-center"}`}
          />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#121212]/45 via-[#121212]/10 to-transparent pointer-events-none" />
        </div>

        <div className="absolute bottom-5 inset-x-5 flex items-center justify-between z-30">
          <div className="px-4 py-2 rounded-2xl bg-[#fbfaf7]/92 border border-[#ebe9e4] backdrop-blur-md shadow-sm">
            <div className="text-sm font-display font-medium text-[#121212] leading-tight">
              Abhiral Jain
            </div>
            <div className="text-[11px] text-[#787773]">AI/ML &amp; Systems Lead</div>
          </div>

          <button
            type="button"
            onClick={() => setActivePhoto((prev) => (prev === "portrait" ? "scenic" : "portrait"))}
            className="px-3.5 py-2 rounded-full bg-[#141414] hover:bg-[#262626] text-white text-xs font-medium flex items-center space-x-1.5 transition-colors shadow-md"
            title="Switch Photo"
          >
            <Camera size={12} />
            <span>{activePhoto === "portrait" ? "Field view" : "Portrait"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
