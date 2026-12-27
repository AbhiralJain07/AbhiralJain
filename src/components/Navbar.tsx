"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/#top", sectionId: "top" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Skills", href: "/#skills", sectionId: "skills" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      setPastHero(window.scrollY > Math.max(420, window.innerHeight * 0.72));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const ids = NAV_ITEMS.map((item) => item.sectionId);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    if (!isHome) return;
    const target = document.getElementById(item.sectionId);
    if (!target) return;
    e.preventDefault();
    setMenuOpen(false);
    setActiveSection(item.sectionId);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${item.sectionId}`);
  };

  const isActive = (item: NavItem) => {
    if (isHome) return activeSection === item.sectionId;
    if (item.sectionId === "projects" && pathname.startsWith("/projects/")) return true;
    return false;
  };

  const hideOnHomeTop = isHome && !pastHero;

  return (
    <>
      <header
        className={`fixed z-50 transition-all duration-500 ease-out flex items-center justify-between ${
          scrolled || isHome
            ? "top-4 left-1/2 -translate-x-1/2 w-[94%] max-w-[1272px] bg-[#fbfaf7]/90 border border-[#ebe9e4] backdrop-blur-md px-5 py-2 rounded-full shadow-[0_8px_28px_-14px_rgba(40,35,25,0.18)]"
            : "top-0 left-0 w-full px-6 py-6 md:px-14 md:py-6 bg-transparent"
        } ${hideOnHomeTop ? "opacity-0 -translate-y-4 pointer-events-none" : "opacity-100 translate-y-0"}`}
      >
        {/* Brand Wordmark matching OrbitHero */}
        <Link
          href={isHome ? "/#top" : "/"}
          onClick={(e) => {
            if (isHome) {
              const top = document.getElementById("top");
              if (top) {
                e.preventDefault();
                setActiveSection("top");
                top.scrollIntoView({ behavior: "smooth", block: "start" });
                window.history.replaceState(null, "", "#top");
              }
            }
          }}
          className="font-sans text-[22px] font-semibold tracking-[-0.035em] leading-7 text-[#111] hover:opacity-80 transition-opacity"
          aria-label="Abhiral Jain - Home"
        >
          Abhiral
          <sup className="text-[10px] font-medium align-top relative -top-[1px] ml-[1px]">°</sup>
        </Link>

        {/* Centered Pill Nav matching OrbitHero */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:inline-flex items-center h-[38px] rounded-[19px] bg-[#fbfaf7] shadow-[inset_0_0_0_1px_#ebe9e4,0_1px_2px_rgba(0,0,0,0.03)] px-1 gap-0.5"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className={`h-[30px] px-3.5 rounded-[15px] inline-flex items-center justify-center text-[13.2px] font-medium tracking-[-0.01em] whitespace-nowrap transition-all duration-200 ${
                  active
                    ? "bg-white text-[#111] shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_10px_-4px_rgba(0,0,0,0.08)]"
                    : "text-[#1b1b1b]/80 hover:text-[#111] hover:bg-[#f1efea]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Resume CTA matching OrbitHero */}
        <div className="hidden md:flex items-center gap-2">
          <a
            href="/Abhiral_Jain_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download="Abhiral_Jain_Resume.pdf"
            className="h-[38px] px-5 rounded-[19px] bg-[#151515] hover:bg-[#262626] text-white inline-flex items-center justify-center gap-1.5 text-[13.5px] font-medium tracking-[-0.01em] transition-colors group"
          >
            <span>Resume</span>
            <ArrowUpRight
              size={13}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-2">
          <a
            href="/Abhiral_Jain_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download="Abhiral_Jain_Resume.pdf"
            className="text-xs px-3.5 py-1.5 rounded-full bg-[#151515] text-white flex items-center gap-1 font-medium"
          >
            <span>Resume</span>
            <ArrowUpRight size={11} />
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-[#141414] p-2 rounded-full bg-white border border-[#e6e4de] hover:bg-[#f3f1ec] transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#fbfaf7]/98 backdrop-blur-xl flex flex-col justify-center px-8 space-y-6 md:hidden border-b border-[#e6e4de]">
          <div className="text-[11px] font-medium text-[#787773] uppercase tracking-[0.16em] mb-1">
            Navigation
          </div>

          {NAV_ITEMS.map((item, idx) => {
            const active = isActive(item);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  if (isHome) {
                    handleNavClick(e, item);
                  } else {
                    setMenuOpen(false);
                  }
                }}
                className={`text-3xl font-display transition-colors flex items-center justify-between ${
                  active ? "text-[#141414] italic" : "text-[#141414]/65 hover:text-[#141414]"
                }`}
              >
                <span>
                  <span className="font-sans text-xs text-[#787773] mr-3 align-middle">
                    0{idx + 1}
                  </span>
                  {item.label}
                </span>
                {active && <span className="text-xs font-sans text-[#787773]">Current</span>}
              </Link>
            );
          })}

          <div className="pt-6 border-t border-[#e6e4de] flex flex-col space-y-3">
            <a
              href="/Abhiral_Jain_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Abhiral_Jain_Resume.pdf"
              onClick={() => setMenuOpen(false)}
              className="text-base font-medium text-[#141414] flex items-center justify-between py-2"
            >
              <span>Download Resume (PDF)</span>
              <ArrowUpRight size={18} />
            </a>
            <button
              onClick={() => {
                setMenuOpen(false);
                window.dispatchEvent(new CustomEvent("toggle-terminal"));
              }}
              className="text-sm text-left text-[#787773] hover:text-[#141414] flex items-center justify-between py-2"
            >
              <span>Open Terminal CLI</span>
              <span className="text-xs border border-[#e6e4de] bg-white px-2 py-0.5 rounded">` key</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
