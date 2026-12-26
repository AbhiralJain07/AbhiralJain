"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [cursorText, setCursorText] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  const inkColor = "#141414";

  useEffect(() => {
    const checkDevice = () => {
      setIsMobile(window.matchMedia("(pointer: coarse)").matches);
    };

    checkDevice();
    window.addEventListener("resize", checkDevice);

    if (isMobile) return () => window.removeEventListener("resize", checkDevice);

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    gsap.set(dot, { xPercent: -50, yPercent: -50, scale: 1 });
    gsap.set(ring, { xPercent: -50, yPercent: -50, scale: 1 });

    const dotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.25, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.25, ease: "power3.out" });

    let hasMoved = false;

    const onMouseMove = (e: MouseEvent) => {
      if (!hasMoved) {
        setIsVisible(true);
        hasMoved = true;
      }
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const interactive = target.closest(
        "a, button, select, input, textarea, [role='button'], [data-hover]"
      );
      const projectCard = target.closest("[data-cursor]");

      if (projectCard) {
        const text = projectCard.getAttribute("data-cursor") || "VIEW";
        setCursorText(text);
        gsap.to(ring, {
          width: 78,
          height: 78,
          backgroundColor: "#141414",
          borderColor: inkColor,
          borderWidth: "1px",
          duration: 0.28,
          ease: "power2.out",
        });
        gsap.to(dot, { scale: 0, duration: 0.18 });
      } else if (interactive) {
        gsap.to(ring, {
          scale: 1.55,
          borderColor: "rgba(20, 20, 20, 0.45)",
          backgroundColor: "rgba(20, 20, 20, 0.05)",
          borderWidth: "1px",
          duration: 0.28,
          ease: "power2.out",
        });
        gsap.to(dot, { scale: 0.5, backgroundColor: inkColor, duration: 0.18 });
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const leavingInteractive = target.closest(
        "a, button, select, input, textarea, [role='button'], [data-hover]"
      );
      const leavingProject = target.closest("[data-cursor]");
      const nextTarget = e.relatedTarget as HTMLElement;
      const enteringInteractive = nextTarget?.closest(
        "a, button, select, input, textarea, [role='button'], [data-hover]"
      );
      const enteringProject = nextTarget?.closest("[data-cursor]");

      if (leavingProject && !enteringProject) {
        setCursorText("");
        gsap.to(ring, {
          width: 30,
          height: 30,
          scale: 1,
          backgroundColor: "transparent",
          borderColor: "rgba(20, 20, 20, 0.28)",
          borderWidth: "1.25px",
          duration: 0.28,
          ease: "power2.out",
        });
        gsap.to(dot, { scale: 1, backgroundColor: inkColor, duration: 0.18 });
      }

      if (leavingInteractive && !enteringInteractive && !enteringProject) {
        gsap.to(ring, {
          scale: 1,
          width: 30,
          height: 30,
          backgroundColor: "transparent",
          borderColor: "rgba(20, 20, 20, 0.28)",
          borderWidth: "1.25px",
          duration: 0.28,
          ease: "power2.out",
        });
        gsap.to(dot, { scale: 1, backgroundColor: inkColor, duration: 0.18 });
      }
    };

    const onMouseDown = () => {
      gsap.to(ring, { scale: 0.85, duration: 0.14 });
      gsap.to(dot, { scale: 1.35, duration: 0.14 });
    };

    const onMouseUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.18 });
      gsap.to(dot, { scale: 1, duration: 0.18 });
    };

    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      window.removeEventListener("resize", checkDevice);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <div
      className={`fixed inset-0 pointer-events-none z-[9999] transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-[30px] h-[30px] rounded-full border border-[#141414]/30 pointer-events-none flex items-center justify-center overflow-hidden transition-[background-color,border-color] duration-300"
        style={{ willChange: "transform, width, height" }}
      >
        {cursorText && (
          <span className="text-[10px] font-medium tracking-widest text-[#fbfaf7] select-none uppercase font-sans">
            {cursorText}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-[7px] h-[7px] rounded-full pointer-events-none bg-[#141414]"
        style={{ willChange: "transform" }}
      />
    </div>
  );
}
