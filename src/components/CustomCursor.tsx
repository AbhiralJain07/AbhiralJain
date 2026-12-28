"use client";

import React, { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

const SPRING_CONFIG = { stiffness: 480, damping: 42, bounce: 0 };

function resolveCursorLabel(target: HTMLElement | null): {
  label: string;
  interactive: boolean;
} {
  if (!target) return { label: "", interactive: false };

  const customCursorEl = target.closest("[data-cursor]");
  if (customCursorEl) {
    const text = customCursorEl.getAttribute("data-cursor") || "VIEW";
    return { label: text, interactive: true };
  }

  const pdfLink = target.closest('a[href$=".pdf"], a[download]');
  if (pdfLink) {
    return { label: "PDF", interactive: true };
  }

  const externalLink = target.closest('a[target="_blank"]');
  if (externalLink) {
    return { label: "OPEN", interactive: true };
  }

  const field = target.closest("input, textarea, select");
  if (field) {
    return { label: "TYPE", interactive: true };
  }

  const clickable = target.closest(
    "a, button, [role='button'], [data-hover]"
  );
  if (clickable) {
    return { label: "CLICK", interactive: true };
  }

  return { label: "", interactive: false };
}

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [label, setLabel] = useState("");

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const followX = useSpring(cursorX, SPRING_CONFIG);
  const followY = useSpring(cursorY, SPRING_CONFIG);

  useEffect(() => {
    const pointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setEnabled(pointerQuery.matches && !motionQuery.matches);
    };

    update();
    pointerQuery.addEventListener("change", update);
    motionQuery.addEventListener("change", update);

    return () => {
      pointerQuery.removeEventListener("change", update);
      motionQuery.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let visible = false;

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) {
        visible = true;
        setIsVisible(true);
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const next = resolveCursorLabel(e.target as HTMLElement | null);
      setLabel(next.label);
      setIsInteractive(next.interactive);
    };

    const handleMouseLeave = () => {
      visible = false;
      setIsVisible(false);
      setLabel("");
      setIsInteractive(false);
    };

    const handleMouseEnter = () => {
      visible = true;
      setIsVisible(true);
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden"
    >
      {/* Pointer arrow synced directly to viewport coordinates */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            key="cursor-pointer"
            data-slot="cursor"
            className="fixed top-0 left-0 pointer-events-none will-change-transform"
            style={{ x: cursorX, y: cursorY, transformOrigin: "top left" }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: isPressed ? 0.82 : isInteractive ? 1.12 : 1,
              opacity: 1,
            }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 520, damping: 32 }}
          >
            <svg
              className="size-6 -translate-x-[2px] -translate-y-[2px] drop-shadow-[0_2px_6px_rgba(0,0,0,0.22)]"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 40 40"
            >
              <path
                fill="#141414"
                stroke="#fbfaf7"
                strokeWidth="2.4"
                strokeLinejoin="round"
                d="M1.8 4.4 7 36.2c.3 1.8 2.6 2.3 3.6.8l3.9-5.7c1.7-2.5 4.5-4.1 7.5-4.3l6.9-.5c1.8-.1 2.5-2.4 1.1-3.5L5 2.5c-1.4-1.1-3.5 0-3.3 1.9Z"
              />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spring-following contextual pill */}
      <AnimatePresence>
        {isVisible && label && (
          <motion.div
            key="cursor-follow"
            data-slot="cursor-follow"
            className="fixed top-0 left-0 pointer-events-none will-change-transform"
            style={{ x: followX, y: followY }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: isPressed ? 0.92 : 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 35 }}
          >
            <div className="translate-x-5 translate-y-5 rounded-full bg-[#141414] px-3 py-1 text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#fbfaf7] shadow-[0_8px_20px_-6px_rgba(20,20,20,0.45)] ring-1 ring-[#fbfaf7]/20 whitespace-nowrap font-sans">
              {label}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
