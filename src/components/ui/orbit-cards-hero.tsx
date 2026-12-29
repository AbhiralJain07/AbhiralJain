"use client";

import Link from "next/link";
import "./orbit-cards-hero.css";
import { useLayoutEffect, useRef, type CSSProperties } from "react";

const ASSETS = {
  atithi: "/projects/atithi.jpg",
  crashrisk: "/projects/crashrisk.jpg",
  itsm: "/projects/itsm.jpg",
};

const THUMBS = [ASSETS.atithi, ASSETS.crashrisk, ASSETS.itsm];

// The design is a fixed 1440x981 stage on md+; mobile gets a dedicated responsive layout below.
const SPARK_ICON =
  '<svg viewBox="0 0 12 12"><path d="M6 1l1.2 3.3L10.5 5.5 7.2 6.7 6 10 4.8 6.7 1.5 5.5l3.3-1.2z" fill="#fff"/></svg>';

type PanelExtra = [string, string, string, string?] | string;
type Panel = [number, number, number, number, string, PanelExtra?];

// [angle, arc, y, height, kind, extra]
const DEFAULT_PANELS: Panel[] = [
  [-18.1, 33.5, -34.3, 84.2, "card", ["ic-g", "ML Models", "Gradient boosting.", ASSETS.crashrisk]],
  [-4.9, 29.2, 102, 74.5, "card", ["ic-p", "Atithi VMS", "Multi-tenant RBAC."]],
  [47.3, 38.9, 43.6, 74.1, "card", ["ic-o", "Systems", "Clean Architecture."]],
  [-41.5, 29.6, 86.4, 89.7, "tile", ASSETS.atithi],
  [44.3, 29, 157.6, 75.6, "tile", ASSETS.crashrisk],
  [-103.8, 24, -30, 92, "card", ["ic-b", "ITSM App", "SLA & ticket tracking."]],
  [112.6, 20.8, -22, 90, "drk"],
  [-105.2, 21, 90.9, 73, "tile", ASSETS.itsm],
  [-127.3, 16, 72.5, 78, "glass"],
  [115.5, 25, 120, 70, "card", ["ic-k", "EvolVIT", "President."]],
  [150, 22, -30, 92, "card", ["ic-t", "Full-Stack", "Next.js & TypeScript."]],
  [178, 26, 70, 84, "tile", ASSETS.atithi],
  [-150, 22, -25, 100, "glass"],
  [-175, 18, 150, 50, "glass"],
];

function inner(k: string, x: PanelExtra | undefined, W: string, H: number) {
  if (k === "card" && Array.isArray(x)) {
    const hz = x[3]
      ? `background:linear-gradient(90deg,rgba(251,251,250,.96) 44%,rgba(251,251,250,.35)),url(${x[3]}) center/cover;`
      : "";
    return `<div class="pn glass" style="width:${W}px;height:${H}px;${hz}"><div class="ct"><i class="${x[0]}">${SPARK_ICON}</i><b style="top:${H / 2 - 21}px">${x[1]}</b><small style="top:${H / 2 + 4}px">${x[2]}</small></div></div>`;
  }
  if (k === "tile" && typeof x === "string") {
    return `<div class="pn tile" style="width:${W}px;height:${H}px;background-image:url(${x});background-position:50% 45%"></div>`;
  }
  return `<div class="pn ${k}" style="width:${W}px;height:${H}px"></div>`;
}

const Arrow = ({ d }: { d: string }) => (
  <svg
    viewBox="0 0 12 12"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={d} />
  </svg>
);

export interface OrbitNavItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface OrbitHeroProps {
  brand?: string;
  navItems?: OrbitNavItem[];
  topCtaLabel?: string;
  topCtaHref?: string;
  titleLine1?: string;
  titleLine2?: string;
  /** Use "\n" for the line break. */
  subtitle?: string;
  primaryCta?: string;
  primaryCtaHref?: string;
  secondaryCta?: string;
  secondaryCtaHref?: string;
  portraitSrc?: string;
  portraitAlt?: string;
  badgeText?: string;
  leftCardTitle?: string;
  leftCardBody?: string;
  rightCardTitle?: string;
  rightCardBody?: string;
  bottomLeftText?: string;
  bottomRightText?: string;
  /** Seconds for one full turn of the card ring. */
  ringSeconds?: number;
  className?: string;
}

const DEFAULT_NAV: OrbitNavItem[] = [
  { label: "Home", href: "#top", active: true },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function OrbitHero({
  brand = "Abhiral",
  navItems = DEFAULT_NAV,
  topCtaLabel = "Resume",
  topCtaHref = "/Abhiral_Jain_Resume.pdf",
  titleLine1 = "Abhiral Jain",
  titleLine2 = "Full-Stack & ML Developer",
  subtitle = "B.Tech CSE (AI & ML) student building full-stack web apps,\nAPI automation workflows, and applied machine learning projects.",
  primaryCta = "View my work",
  primaryCtaHref = "#projects",
  secondaryCta = "Resume PDF",
  secondaryCtaHref = "/Abhiral_Jain_Resume.pdf",
  portraitSrc = "/projects/abhiral-orbit-cutout.png",
  portraitAlt = "Abhiral Jain",
  badgeText = "FULL-STACK DEV • APPLIED ML —",
  leftCardTitle = "Applied ML\n& Risk Models.",
  leftCardBody = "Gradient boosting &\ninteractive demos.",
  rightCardTitle = "EvolVIT\nPresident.",
  rightCardBody = "Strategic direction,\nevents & collaborations.",
  bottomLeftText = "Open to SDE & ML\ninternship / placement roles.",
  bottomRightText = "Clear systems.\nPractical code.",
  ringSeconds = 46,
  className,
}: OrbitHeroProps) {
  const root = useRef<HTMLElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);

  // Scale the 1440px stage to the section's width.
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) =>
      el.style.setProperty("--oh-s", String(e.contentRect.width / 1440)),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // A ring of curved glass panels around the portrait.
  useLayoutEffect(() => {
    const rootEl = root.current;
    const spin = spinRef.current;
    if (!rootEl || !spin) return;
    if (navigator.webdriver || /[?&]still/.test(location.search)) rootEl.classList.add("still");
    const R = 339;
    const MAXSTEP = 3.4;
    const SPEED = 360 / ringSeconds;
    spin.innerHTML = "";
    spin.parentNode?.querySelector(".path")?.remove();
    const path = document.createElement("div");
    path.className = "path";
    path.style.cssText = `width:${2 * (R + 3)}px;height:${2 * (R + 3)}px;left:${-(R + 3)}px;top:${-(R + 3)}px;transform:translateY(-52px) rotateX(90deg)`;
    spin.parentNode?.insertBefore(path, spin);

    const panels = DEFAULT_PANELS.map((p) => {
      const phi = p[0];
      const arc = p[1];
      const y = p[2];
      const H = p[3];
      const k = p[4];
      const n = Math.ceil(arc / MAXSTEP);
      const d = arc / n;
      const rad = Math.PI / 180;
      const W = R * arc * rad;
      const slice = W / n;
      const chord = 2 * R * Math.sin((d * rad) / 2) + 1.2;
      const el = document.createElement("div");
      let html = "";
      el.className = "pnl";
      for (let i = 0; i < n; i++) {
        const a = phi - arc / 2 + d * (i + 0.5);
        html += `<div class="st" style="width:${chord.toFixed(2)}px;height:${H}px;left:${(-chord / 2).toFixed(2)}px;top:${y - H / 2}px;transform:rotateY(${a.toFixed(3)}deg) translateZ(${(R * Math.cos((d * rad) / 2)).toFixed(2)}px)"><div style="position:absolute;top:0;left:${(-(i * slice) - (chord - slice) / 2).toFixed(2)}px">${inner(k, p[5], W.toFixed(1), H)}</div></div>`;
      }
      el.innerHTML = html;
      spin.appendChild(el);
      return { el, phi, back: null as boolean | null };
    });

    const place = (a: number) => {
      spin.style.transform = `rotateY(${a.toFixed(2)}deg)`;
      panels.forEach((p) => {
        const b = Math.cos(((p.phi + a) * Math.PI) / 180) < 0.02;
        if (b !== p.back) {
          p.back = b;
          p.el.classList.toggle("bk", b);
        }
      });
    };
    place(0);
    if (rootEl.classList.contains("still")) return () => path.remove();
    let raf = 0;
    const t0 = performance.now();
    const f = (now: number) => {
      place(((now - t0) / 1000) * SPEED);
      raf = requestAnimationFrame(f);
    };
    f(t0);
    return () => {
      cancelAnimationFrame(raf);
      path.remove();
    };
  }, [ringSeconds]);

  const lines = (text: string) =>
    text.split("\n").map((l, i) => (
      <span key={i}>
        {i > 0 && <br />}
        {l}
      </span>
    ));

  const isExternalPdf = (href: string) => href.endsWith(".pdf") || href.startsWith("http");

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const hashIdx = href.indexOf("#");
    if (hashIdx === -1) return;
    const id = href.slice(hashIdx + 1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <>
      {/* Desktop / tablet scaled 1440×981 Orbit stage */}
      <section ref={root} className={"oh hidden md:block" + (className ? " " + className : "")}>
        <div className="oh-stage">
          <Link href="#top" onClick={(e) => handleAnchor(e, "#top")} className="abs logo in-nav">
            {brand}
            <sup>°</sup>
          </Link>

          <nav className="abs menu in-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchor(e, item.href)}
                className={item.active ? "on" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {isExternalPdf(topCtaHref) ? (
            <a
              href={topCtaHref}
              target="_blank"
              rel="noopener noreferrer"
              download="Abhiral_Jain_Resume.pdf"
              className="abs app in-nav"
            >
              {topCtaLabel} <Arrow d="M3 9L9 3M4 3h5v5" />
            </a>
          ) : (
            <Link href={topCtaHref} className="abs app in-nav">
              {topCtaLabel} <Arrow d="M3 9L9 3M4 3h5v5" />
            </Link>
          )}

          <h1 className="abs h1">
            <span className="l1">{titleLine1}</span>
            <span className="l2">{titleLine2}</span>
          </h1>
          <p className="abs sub">{lines(subtitle)}</p>

          <Link
            href={primaryCtaHref}
            onClick={(e) => handleAnchor(e, primaryCtaHref)}
            className="abs btn go"
          >
            {primaryCta} <Arrow d="M1.5 6h9M7 2.5L10.5 6 7 9.5" />
          </Link>

          {isExternalPdf(secondaryCtaHref) ? (
            <a
              href={secondaryCtaHref}
              target="_blank"
              rel="noopener noreferrer"
              download="Abhiral_Jain_Resume.pdf"
              className="abs btn watch"
            >
              <i>
                <svg
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 2.5v5.5M3.5 5.8L6 8.3l2.5-2.5M2.5 10h7" />
                </svg>
              </i>
              {secondaryCta}
            </a>
          ) : (
            <Link href={secondaryCtaHref} className="abs btn watch">
              <i>
                <Arrow d="M1.5 6h9M7 2.5L10.5 6 7 9.5" />
              </i>
              {secondaryCta}
            </Link>
          )}

          <svg className="abs lines" viewBox="0 0 1440 981">
            <path
              className="base"
              style={{ "--len": "240" } as CSSProperties}
              d="M219 446C219 520 262 598 420 612"
            />
            <path
              className="base"
              style={{ "--len": "230" } as CSSProperties}
              d="M1216 548C1214 604 1176 646 1016 662"
            />
            <path className="pulse" d="M219 446C219 520 262 598 420 612" />
            <path className="pulse r" d="M1216 548C1214 604 1176 646 1016 662" />
          </svg>

          <div className="abs scene">
            <div className="world">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="man" src={portraitSrc} alt={portraitAlt} />
              <div className="ringwrap">
                <div className="orb">
                  <div className="spin" ref={spinRef} />
                </div>
              </div>
            </div>
          </div>

          <div className="card cardL">
            <div
              className="float card"
              style={{ position: "absolute", inset: 0, boxShadow: "none", background: "transparent" }}
            >
              <span className="wave">
                <b />
                <b />
                <b />
                <b />
                <b />
              </span>
              <h4>{lines(leftCardTitle)}</h4>
              <p>{lines(leftCardBody)}</p>
            </div>
          </div>

          <div className="card cardR">
            <div
              className="float card"
              style={{ position: "absolute", inset: 0, boxShadow: "none", background: "transparent" }}
            >
              <span className="stack">
                {THUMBS.map((src) => (
                  <i key={src} style={{ backgroundImage: `url(${src})` }} />
                ))}
                <i className="plus">+</i>
              </span>
              <h4>{lines(rightCardTitle)}</h4>
              <p>{lines(rightCardBody)}</p>
            </div>
          </div>

          <div className="abs badge">
            <svg className="orb" viewBox="0 0 90 90">
              <defs>
                <path id="oh-circ" d="M45 45m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0" />
              </defs>
              <text>
                <textPath href="#oh-circ" startOffset="0" textLength="222">
                  {badgeText}
                </textPath>
              </text>
            </svg>
            <svg className="star" viewBox="-15 -15 30 30">
              <path
                d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z"
                fill="#141414"
              />
            </svg>
          </div>

          <span className="abs tl-line corner" />
          <p className="abs trusted corner">{lines(bottomLeftText)}</p>
          <div className="abs avs">
            {THUMBS.map((src) => (
              <i key={src} style={{ backgroundImage: `url(${src})` }} />
            ))}
            <i className="plus">+</i>
          </div>

          <svg className="abs br-star" viewBox="-11 -12 22 24">
            <path
              d="M0-12C.8-3.2 2.4-1.2 10 0C2.4 1.2.8 3.2 0 12C-.8 3.2-2.4 1.2-10 0C-2.4-1.2-.8-3.2 0-12Z"
              fill="#141414"
            />
          </svg>
          <span className="abs br-line corner" />
          <p className="abs calm corner">{lines(bottomRightText)}</p>
        </div>
        <div className="oh-fade" aria-hidden />
      </section>

      {/* Mobile responsive Orbit Hero */}
      <section
        className="md:hidden relative overflow-hidden bg-transparent text-[#111] pt-6 px-5"
        style={{ fontFamily: '"Orbit Inter", Inter, system-ui, sans-serif' }}
      >
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="text-xl font-semibold tracking-tight text-[#111]">
            {brand}
            <sup className="text-[10px] ml-0.5 align-top">°</sup>
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="#projects"
              onClick={(e) => handleAnchor(e, "#projects")}
              className="px-3 py-1.5 rounded-full text-xs font-medium text-[#1b1b1b] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06)] border border-[#ebe9e4]"
            >
              Projects
            </Link>
            <a
              href={topCtaHref}
              target="_blank"
              rel="noopener noreferrer"
              download="Abhiral_Jain_Resume.pdf"
              className="px-3.5 py-1.5 rounded-full text-xs font-medium text-white bg-[#151515]"
            >
              {topCtaLabel}
            </a>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 text-center space-y-4">
          <h1
            className="text-[40px] sm:text-[46px] leading-[0.94] tracking-[-0.04em] text-[#121212]"
            style={{ fontFamily: '"Orbit Newsreader", Newsreader, serif' }}
          >
            <span className="block font-medium">{titleLine1}</span>
            <span className="block italic font-normal">{titleLine2}</span>
          </h1>
          <p className="text-sm leading-relaxed text-[#787773] max-w-sm mx-auto">
            {subtitle.replace(/\n/g, " ")}
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={primaryCtaHref}
              onClick={(e) => handleAnchor(e, primaryCtaHref)}
              className="px-5 py-2.5 sm:py-3 rounded-full bg-[#141414] text-white text-sm font-medium shadow-md"
            >
              {primaryCta} →
            </Link>
            <Link
              href="#contact"
              onClick={(e) => handleAnchor(e, "#contact")}
              className="px-5 py-2.5 sm:py-3 rounded-full bg-white text-[#141414] border border-[#e4e2dc] text-sm font-medium"
            >
              Contact
            </Link>
          </div>
        </div>

        <div className="relative mt-8 flex justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={portraitSrc}
            alt={portraitAlt}
            className="w-[82%] max-w-[340px] h-auto object-contain object-bottom drop-shadow-[0_20px_36px_rgba(25,22,18,0.14)]"
          />
        </div>
      </section>
    </>
  );
}

export default OrbitHero;
