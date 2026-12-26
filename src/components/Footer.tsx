"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { Github, Linkedin } from "@/components/Icons";

export default function Footer() {
  return (
    <footer className="w-full border-t border-[#e8e6e0] bg-[#fbfaf7] py-14 px-6 md:px-14 text-xs text-[#787773]">
      <div className="max-w-[1272px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start space-y-2.5">
          <Link
            href="/"
            className="font-sans text-[22px] font-semibold tracking-[-0.035em] leading-7 text-[#111]"
            aria-label="Abhiral Jain Home"
          >
            Abhiral
            <sup className="text-[10px] font-medium align-top relative -top-[1px] ml-[1px]">°</sup>
          </Link>
          <p className="text-[#787773] text-[13px] text-center md:text-left">
            AI/ML Engineer &amp; Full-Stack Developer • VIT Bhopal
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-[13px] font-medium text-[#1b1b1b]/80">
          <Link href="/#top" className="hover:text-[#111] transition-colors">
            Home
          </Link>
          <Link href="/#about" className="hover:text-[#111] transition-colors">
            About
          </Link>
          <Link href="/#experience" className="hover:text-[#111] transition-colors">
            Experience
          </Link>
          <Link href="/#projects" className="hover:text-[#111] transition-colors">
            Projects
          </Link>
          <Link href="/#skills" className="hover:text-[#111] transition-colors">
            Skills
          </Link>
          <Link href="/#resume" className="hover:text-[#111] transition-colors">
            Resume
          </Link>
          <Link href="/#contact" className="hover:text-[#111] transition-colors">
            Contact
          </Link>
        </div>

        {/* Socials */}
        <div className="flex items-center gap-5 text-[#141414]">
          <a
            href="mailto:jainabhiral7@gmail.com"
            className="flex items-center gap-1.5 text-[13px] font-medium hover:opacity-70 transition-opacity py-1"
            title="Email Abhiral Jain"
          >
            <Mail size={14} />
            <span>Email</span>
          </a>
          <a
            href="https://www.linkedin.com/in/jainabhiral/?isSelfProfile=true"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-[13px] font-medium hover:opacity-70 transition-opacity py-1"
            title="LinkedIn Profile"
          >
            <Linkedin size={14} />
            <span>LinkedIn</span>
            <ArrowUpRight size={11} />
          </a>
          <a
            href="https://github.com/AbhiralJain07"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-[13px] font-medium hover:opacity-70 transition-opacity py-1"
            title="GitHub Profile"
          >
            <Github size={14} />
            <span>GitHub</span>
            <ArrowUpRight size={11} />
          </a>
        </div>
      </div>

      <div className="max-w-[1272px] mx-auto mt-10 pt-6 border-t border-[#ebe9e4] flex flex-col sm:flex-row items-center justify-between text-[12px] text-[#8b8a87] gap-2">
        <div>© {new Date().getFullYear()} Abhiral Jain. All rights reserved.</div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span>Sub-200ms Latency</span>
          <span>•</span>
          <span>DPDP Act Compliant</span>
          <span>•</span>
          <a
            href="/Abhiral_Jain_Resume.pdf"
            download="Abhiral_Jain_Resume.pdf"
            className="text-[#141414] hover:opacity-70 transition-opacity font-medium"
          >
            Resume.pdf
          </a>
          <span>•</span>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("toggle-terminal"))}
            className="hover:text-[#141414] transition-colors"
          >
            CLI (`)
          </button>
        </div>
      </div>
    </footer>
  );
}
