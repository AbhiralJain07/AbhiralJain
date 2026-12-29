// Built using Hyperiux Vault: https://vault.hyperiux.com
"use client";

import {
  forwardRef,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EditorialRings3D } from "@/components/ui/tech-orbit-3d";

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
}

const REDUCED_PERSPECTIVE = "4800px";

const MOBILE_BREAKPOINT = 640;
const TABLET_BREAKPOINT = 1025;

const MOBILE_STEP = 1.6;
const TABLET_STEP = 4.5;
const DESKTOP_STEP = 7;

const MOBILE_ROTATE_IN = -45;
const TABLET_ROTATE_IN = -65;
const DESKTOP_ROTATE_IN = -80;

const MOBILE_ROTATE_OUT = 40;
const TABLET_ROTATE_OUT = 55;
const DESKTOP_ROTATE_OUT = 68;

const ROTATE_X_NEGATIVE = 4;
const ROTATE_X_POSITIVE = -4;

const ROTATION_REDUCTION_FACTOR = 0.15;

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface CardsRotateSliderImage {
  src?: string;
  text?: string;
}

const DEFAULT_IMAGES: CardsRotateSliderImage[] = [
  { src: "/projects/atithi.jpg", text: "Atithi VMS" },
  { src: "/projects/crashrisk.jpg", text: "CrashRisk ML" },
  { src: "/projects/itsm.jpg", text: "Enterprise ITSM" },
];

export interface CardsRotateSliderProps {
  /** Image slides for the default Hyperiux mode. Ignored when `items` is provided. */
  images?: CardsRotateSliderImage[];
  /** Custom React card nodes rendered inside the 3D scroll-pinned horizontal track. */
  items?: ReactNode[];
  /** Optional header rendered cleanly inside the sticky viewport above the rotating track. */
  header?: ReactNode;
  /** Optional label for the subtle scroll-progress footer inside the sticky frame. */
  footerLabel?: string;
  /** Multiplier on the per-breakpoint rotateY entrance/exit strength. */
  rotationAmount?: number;
  /** Multiplier on the per-breakpoint vertical drift each card travels while scrolling past. */
  verticalDrift?: number;
  /** GSAP ScrollTrigger scrub smoothing value on the horizontal track. */
  scrollSmoothing?: number;
  /** 3D perspective distance (px) applied to the sticky track. */
  perspective?: number;
  /** Shows the text caption overlay when using `images`. */
  showCaptions?: boolean;
  /** Color of the card caption text when using `images`. */
  textColor?: string;
  /** Background color of the pinned section. */
  backgroundColor?: string;
  /** Wrapper width/height classes for each card slot. */
  cardClassName?: string;
  /** Track horizontal padding classes so the first and last cards center cleanly. */
  trackPaddingClassName?: string;
  /** Additional classes on the outer scroll runway container. */
  className?: string;
  /** Key that forces a clean ScrollTrigger recalculation when item sets change (e.g. filters). */
  resetKey?: string | number;
}

/**
 * Horizontally scroll-pinned track of 3D cards that rotate in from one side,
 * settle flat in the center, and rotate out the other — powered by GSAP
 * ScrollTrigger with a nested per-card timeline.
 */
export default function CardsRotateSlider({
  images = DEFAULT_IMAGES,
  items,
  header,
  footerLabel = "Scroll to rotate",
  rotationAmount = 0.72,
  verticalDrift = 0.75,
  scrollSmoothing = 0.85,
  perspective = 1400,
  showCaptions = true,
  textColor = "#ffffff",
  backgroundColor = "#fbfaf7",
  cardClassName = "w-[310px] sm:w-[340px] md:w-[360px]",
  trackPaddingClassName = "pl-[calc(50vw-180px)] pr-[calc(50vw-180px)] max-sm:pl-[calc(50vw-155px)] max-sm:pr-[calc(50vw-155px)]",
  className = "",
  resetKey,
}: CardsRotateSliderProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const wrappersRef = useRef<(HTMLDivElement | null)[]>([]);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [progress, setProgress] = useState(0);
  const lastPctRef = useRef(-1);

  const count = items ? items.length : images.length;

  useEffect(() => {
    setReducedMotion(prefersReducedMotion());
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const outer = outerRef.current;
    const track = trackRef.current;
    if (!outer || !track) return;

    const onResize = () => {
      const travel = Math.max(0, track.scrollWidth - window.innerWidth);
      outer.style.height = `${travel + window.innerHeight}px`;
    };

    onResize();

    const resizeObserver = new ResizeObserver(() => {
      onResize();
      ScrollTrigger.refresh();
    });

    resizeObserver.observe(track);
    window.addEventListener("resize", onResize);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [count, resetKey]);

  useIsomorphicLayoutEffect(() => {
    const outer = outerRef.current;
    const track = trackRef.current;
    if (!outer || !track) return;

    cardsRef.current = cardsRef.current.slice(0, count);
    wrappersRef.current = wrappersRef.current.slice(0, count);

    const isMobile = window.innerWidth < MOBILE_BREAKPOINT;
    const isTablet = window.innerWidth >= MOBILE_BREAKPOINT && window.innerWidth < TABLET_BREAKPOINT;

    const context = gsap.context(() => {
      const travel = Math.max(0, track.scrollWidth - window.innerWidth);

      // Reset transform before creating new tween (important on filter changes).
      gsap.set(track, { x: 0 });

      if (travel <= 10 || count <= 1) {
        cardsRef.current.forEach((card) => {
          if (!card) return;
          gsap.set(card, { rotateY: 0, rotateX: 0, opacity: 1, y: 0 });
        });
        setProgress(100);
        lastPctRef.current = 100;
        return;
      }

      const horizontalTween = gsap.to(track, {
        x: () => -Math.max(0, track.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: outer,
          start: "top top",
          end: () => `+=${Math.max(0, track.scrollWidth - window.innerWidth)}`,
          scrub: reducedMotion ? true : scrollSmoothing,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const pct = Math.round(self.progress * 100);
            if (pct !== lastPctRef.current) {
              lastPctRef.current = pct;
              setProgress(pct);
            }
          },
        },
      });

      cardsRef.current.forEach((card, index) => {
        const wrapper = wrappersRef.current[index];
        if (!card || !wrapper) return;

        const mid = Math.floor(count / 2);
        const step = (isMobile ? MOBILE_STEP : isTablet ? TABLET_STEP : DESKTOP_STEP) * verticalDrift;

        let offset: number;
        if (index < mid) {
          offset = -((mid - index) * step);
        } else {
          offset = (index - mid + 1) * step;
        }

        const rotationScale = reducedMotion ? ROTATION_REDUCTION_FACTOR : 1;
        const rotateXValue = (offset < 0 ? ROTATE_X_NEGATIVE : ROTATE_X_POSITIVE) * rotationScale;
        const rotateInValue =
          (isMobile ? MOBILE_ROTATE_IN : isTablet ? TABLET_ROTATE_IN : DESKTOP_ROTATE_IN) *
          rotationScale *
          rotationAmount;
        const rotateOutValue =
          (isMobile ? MOBILE_ROTATE_OUT : isTablet ? TABLET_ROTATE_OUT : DESKTOP_ROTATE_OUT) *
          rotationScale *
          rotationAmount;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapper,
            containerAnimation: horizontalTween,
            start: "left 100%",
            end: "right 0%",
            scrub: true,
          },
        });

        tl.fromTo(
          card,
          {
            rotateY: rotateInValue,
            rotateX: rotateXValue,
            opacity: 0.72,
            y: `${offset}vh`,
          },
          {
            rotateY: 0,
            rotateX: 0,
            opacity: 1,
            y: 0,
            ease: "none",
          }
        ).to(card, {
          rotateY: rotateOutValue,
          opacity: 0.78,
          y: `${-offset}vh`,
          ease: "none",
        });
      });

      ScrollTrigger.refresh();
    }, outer);

    return () => context.revert();
  }, [count, rotationAmount, verticalDrift, scrollSmoothing, reducedMotion, resetKey]);

  const showFooter = count > 1;

  return (
    <div
      ref={outerRef}
      className={`relative w-full ${className}`}
      style={{ overflowX: "clip", backgroundColor }}
    >
      <div
        className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden pt-[76px] pb-4 sm:pt-20 sm:pb-5 md:pt-[84px] md:pb-6"
        style={{ perspective: reducedMotion ? REDUCED_PERSPECTIVE : `${perspective}px` }}
      >
        {/* Ambient 3D concentric orbital rings & receding dot grid */}
        <EditorialRings3D />

        {/* Optional pinned section header */}
        {header && (
          <div className="relative z-20 w-full max-w-[1272px] mx-auto px-5 sm:px-6 md:px-14 shrink-0">
            {header}
          </div>
        )}

        {/* Horizontally scrolling 3D rotating track */}
        <div className="relative flex flex-1 min-h-0 items-center w-full overflow-visible">
          <div
            ref={trackRef}
            className={`flex h-full items-center will-change-transform gap-6 sm:gap-8 md:gap-12 ${trackPaddingClassName}`}
            style={{ transformStyle: "preserve-3d" }}
          >
            {items
              ? items.map((node, index) => (
                  <div
                    key={index}
                    ref={(element) => {
                      wrappersRef.current[index] = element;
                    }}
                    className={`relative flex shrink-0 items-center justify-center ${cardClassName}`}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <div
                      ref={(element) => {
                        cardsRef.current[index] = element;
                      }}
                      className="w-full origin-center"
                      style={{
                        transformStyle: "preserve-3d",
                        zIndex: count - index,
                        backfaceVisibility: "hidden",
                      }}
                    >
                      {node}
                    </div>
                  </div>
                ))
              : images.map((img, index) => (
                  <div
                    key={index}
                    ref={(element) => {
                      wrappersRef.current[index] = element;
                    }}
                    className={`relative flex h-[45vh] shrink-0 items-center justify-center ${cardClassName}`}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <RotationCard
                      ref={(element) => {
                        cardsRef.current[index] = element;
                      }}
                      src={img.src}
                      text={img.text}
                      index={index}
                      total={images.length}
                      showCaptions={showCaptions}
                      textColor={textColor}
                    />
                  </div>
                ))}
          </div>
        </div>

        {/* Hairline scroll-progress indicator */}
        {showFooter && (
          <div className="relative z-20 w-full max-w-[1272px] mx-auto px-5 sm:px-6 md:px-14 shrink-0 flex items-center gap-3 sm:gap-4">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#787773] font-medium whitespace-nowrap">
              {footerLabel}
            </span>
            <div className="relative h-[1px] flex-1 bg-[#d9d6cf]">
              <div
                className="absolute inset-y-0 left-0 bg-[#141414] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[11px] text-[#8b8a87] tabular-nums w-9 text-right">
              {progress}%
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

interface RotationCardProps {
  src?: string;
  index: number;
  total: number;
  text?: string;
  showCaptions: boolean;
  textColor: string;
}

const RotationCard = forwardRef<HTMLDivElement, RotationCardProps>(
  ({ src, index, total, text, showCaptions, textColor }, ref) => {
    return (
      <div
        ref={ref}
        className="relative h-[45vh] w-full origin-right overflow-hidden rounded-[26px]"
        style={{
          transformStyle: "preserve-3d",
          zIndex: total - index,
        }}
      >
        <div className="relative h-full w-full" style={{ transformStyle: "preserve-3d" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={text || "slide"} className="absolute inset-0 h-full w-full object-cover" />
        </div>

        {showCaptions && text && (
          <div
            className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-center text-[1.4vw] font-medium max-[1025px]:text-[2.4vw] max-md:text-[4vw]"
            style={{
              color: textColor,
              textShadow: "0 0.15vw 0.35vw rgba(0,0,0,0.35), 0 0.45vw 1.2vw rgba(0,0,0,0.35)",
            }}
          >
            {text}
          </div>
        )}
      </div>
    );
  }
);

RotationCard.displayName = "RotationCard";
