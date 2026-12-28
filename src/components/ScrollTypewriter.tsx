"use client";

import React, { useMemo, useState } from "react";
import { MotionValue, useMotionValueEvent } from "framer-motion";

export interface TypeSegment {
  text: string;
  className?: string;
}

interface ScrollTypewriterProps {
  segments: TypeSegment[];
  progress: MotionValue<number>;
  start: number;
  end: number;
  as?: "h2" | "p" | "span";
  className?: string;
  caretClassName?: string;
  reducedMotion?: boolean;
}

/**
 * Scroll-scrubbed typewriter reveal with zero layout shift.
 * Untyped characters remain rendered transparently to reserve exact line wraps and height.
 */
export default function ScrollTypewriter({
  segments,
  progress,
  start,
  end,
  as = "p",
  className,
  caretClassName = "bg-[#141414]",
  reducedMotion = false,
}: ScrollTypewriterProps) {
  const { total, fullText, segmentBounds } = useMemo(() => {
    let cursor = 0;
    const bounds = segments.map((seg) => {
      const begin = cursor;
      cursor += seg.text.length;
      return { begin, finish: cursor };
    });
    return {
      total: cursor,
      fullText: segments.map((s) => s.text).join(""),
      segmentBounds: bounds,
    };
  }, [segments]);

  const computeCount = (v: number) => {
    if (reducedMotion || v >= end) return total;
    if (v <= start) return 0;
    const ratio = (v - start) / Math.max(0.001, end - start);
    return Math.max(0, Math.min(total, Math.round(ratio * total)));
  };

  const [count, setCount] = useState<number>(() =>
    reducedMotion ? total : computeCount(progress.get())
  );

  useMotionValueEvent(progress, "change", (v) => {
    if (reducedMotion) return;
    const next = computeCount(v);
    setCount((prev) => (prev === next ? prev : next));
  });

  const Tag = as;

  if (reducedMotion) {
    return (
      <Tag className={className}>
        {segments.map((seg, i) => (
          <span key={i} className={seg.className}>
            {seg.text}
          </span>
        ))}
      </Tag>
    );
  }

  const isTyping = count > 0 && count < total;
  // Determine which segment owns the caret position
  const activeSegIdx = isTyping
    ? segmentBounds.findIndex((b) => count > b.begin && count <= b.finish)
    : -1;

  return (
    <Tag className={className}>
      <span className="sr-only">{fullText}</span>
      <span aria-hidden="true">
        {segments.map((seg, i) => {
          const { begin } = segmentBounds[i];
          const localTyped = Math.max(0, Math.min(seg.text.length, count - begin));
          const typed = seg.text.slice(0, localTyped);
          const untyped = seg.text.slice(localTyped);
          const showCaret = isTyping && i === activeSegIdx;

          return (
            <span key={i} className={seg.className}>
              {typed}
              {showCaret && (
                <span
                  aria-hidden="true"
                  className={`inline-block w-[1.5px] h-[0.86em] align-[-0.08em] -mr-[1.5px] animate-pulse ${caretClassName}`}
                />
              )}
              {untyped && (
                <span className="text-transparent select-none">{untyped}</span>
              )}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
