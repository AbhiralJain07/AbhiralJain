"use client";

import React, { useState, useEffect, useRef } from "react";
import { Terminal, X, Volume2, VolumeX } from "lucide-react";
import { getExperiences, getProjects, Experience, Project } from "@/lib/data";
import { TECH_CATEGORIES } from "@/lib/constants";
import { SITE_CONFIG } from "@/lib/site-config";
import gsap from "gsap";

interface LogLine {
  text: string;
  type: "input" | "output" | "error" | "system";
}

const ALL_COMMANDS = [
  "help",
  "about",
  "whoami",
  "contact",
  "experience",
  "resume",
  "cv",
  "skills",
  "projects",
  "project",
  "hud",
  "matrix",
  "clear",
  "exit",
];

export default function TerminalCLI() {
  const [isOpen, setIsOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false); // Keystroke audio OFF by default
  const [history, setHistory] = useState<LogLine[]>([
    { text: "AJ_OS [Version 1.05.26 - Portfolio Build]", type: "system" },
    { text: "(c) 2026 Abhiral Jain. All rights reserved.", type: "system" },
    { text: "", type: "system" },
    { text: "Type 'help' to fetch command directory or press ` to toggle drawer.", type: "system" },
    { text: "Tip: Press Tab for command autocompletion.", type: "system" },
    { text: "", type: "system" },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isMatrix, setIsMatrix] = useState(false);
  const [projects] = useState<Project[]>(getProjects());
  const [experiences] = useState<Experience[]>(getExperiences());

  const drawerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const historyEndRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Web Audio keypress click synthesizer
  const playKeyPressSound = () => {
    if (!soundEnabled) return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(600 + Math.random() * 400, ctx.currentTime);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    } catch {
      // Ignore audio block flags
    }
  };

  // Keyboard shortcut ` (backtick) global listener
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (isMatrix) {
        setIsMatrix(false);
        e.preventDefault();
        return;
      }

      if (e.key === "`" || e.key === "~") {
        const active = document.activeElement;
        const isInput =
          active &&
          (active.tagName === "INPUT" ||
            active.tagName === "TEXTAREA" ||
            active.getAttribute("contenteditable") === "true");

        if (!isInput) {
          e.preventDefault();
          setIsOpen((prev) => !prev);
        }
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [isMatrix]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      gsap.fromTo(
        drawerRef.current,
        { x: "100%" },
        { x: "0%", duration: 0.45, ease: "power3.out" }
      );
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  // Keep terminal scrolled to bottom
  useEffect(() => {
    if (historyEndRef.current) {
      historyEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [history]);

  // Matrix screensaver renderer
  useEffect(() => {
    if (!isMatrix || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const characters = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ$@#%+=-*";
    const charArr = characters.split("");
    const fontSize = 11;
    const columns = Math.floor(canvas.width / fontSize);

    const drops: number[] = [];
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
    }

    const draw = () => {
      ctx.fillStyle = "rgba(7, 7, 8, 0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#00e5ff";
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = charArr[Math.floor(Math.random() * charArr.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillText(text, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [isMatrix]);

  // Shell Command Parser
  const runCommand = (commandStr: string) => {
    const trimmed = commandStr.trim();
    if (!trimmed) return;

    setCommandHistory((prev) => [trimmed, ...prev.filter((c) => c !== trimmed)].slice(0, 30));
    setHistoryIndex(-1);

    setHistory((prev) => [...prev, { text: `visitor@aj_os:~$ ${trimmed}`, type: "input" }]);

    const parts = trimmed.split(" ");
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    switch (cmd) {
      case "help":
        setHistory((prev) => [
          ...prev,
          { text: "--------------------------------------------------------", type: "system" },
          { text: "AJ_OS SHELL UTILITIES V1.05 COMMAND DIRECTORY:", type: "system" },
          { text: "  whoami     - Identity, credentials, and active system context.", type: "system" },
          { text: "  about      - Read developer biography and mission statement.", type: "system" },
          { text: "  contact    - Instant email, LinkedIn, and GitHub coordinates.", type: "system" },
          { text: "  experience - Query career roles, impact metrics, and leadership.", type: "system" },
          { text: "  resume     - Download or open Abhiral's verified PDF resume.", type: "system" },
          { text: "  skills     - Query full stack & ML technical stack.", type: "system" },
          { text: "  projects   - List featured projects.", type: "system" },
          { text: "  project    - Inspect project details. Usage: project <num>", type: "system" },
          { text: "  matrix     - Toggle green matrix screensaver overlay.", type: "system" },
          { text: "  clear      - Flush terminal logs buffer.", type: "system" },
          { text: "  exit       - Terminate terminal drawer session.", type: "system" },
          { text: "--------------------------------------------------------", type: "system" },
        ]);
        break;

      case "whoami":
        setHistory((prev) => [
          ...prev,
          { text: `SYS IDENTITY: ${SITE_CONFIG.name.toUpperCase()}`, type: "system" },
          { text: `  ROLE         : ${SITE_CONFIG.role}`, type: "system" },
          { text: `  AFFILIATION  : ${SITE_CONFIG.currentAffiliation.role} at ${SITE_CONFIG.currentAffiliation.organization} (prev. ${SITE_CONFIG.currentAffiliation.previousRole})`, type: "system" },
          { text: `  EDUCATION    : ${SITE_CONFIG.education.degree}, ${SITE_CONFIG.education.institution} (${SITE_CONFIG.education.period})`, type: "system" },
          { text: `  STATUS       : ${SITE_CONFIG.availability.open}`, type: "system" },
        ]);
        break;

      case "contact":
      case "email":
        setHistory((prev) => [
          ...prev,
          { text: "DIRECT CONTACT CHANNELS:", type: "system" },
          { text: `  EMAIL    : ${SITE_CONFIG.email}`, type: "system" },
          { text: `  LINKEDIN : ${SITE_CONFIG.linkedin.url}`, type: "system" },
          { text: `  GITHUB   : ${SITE_CONFIG.github.url}`, type: "system" },
          { text: `  PORTFOLIO: ${SITE_CONFIG.url}`, type: "system" },
        ]);
        break;

      case "resume":
      case "cv":
        if (typeof window !== "undefined") {
          window.open(SITE_CONFIG.resume.path, "_blank");
        }
        setHistory((prev) => [
          ...prev,
          { text: `FETCHING RESUME: Opening ${SITE_CONFIG.resume.path}...`, type: "system" },
          { text: `  CANDIDATE  : ${SITE_CONFIG.name}`, type: "system" },
          { text: `  EDUCATION  : ${SITE_CONFIG.education.degree}, ${SITE_CONFIG.education.institution} (${SITE_CONFIG.education.period})`, type: "system" },
          { text: `  LEADERSHIP : ${SITE_CONFIG.currentAffiliation.role} at ${SITE_CONFIG.currentAffiliation.organization} (prev. ${SITE_CONFIG.currentAffiliation.previousRole})`, type: "system" },
          { text: "  INTERNSHIPS: Software Development Intern (WeWin), Full Stack Intern (DataTrack)", type: "system" },
          { text: "  PDF STATUS : Download triggered / Opened in browser tab.", type: "system" },
        ]);
        break;

      case "about":
        setHistory((prev) => [
          ...prev,
          { text: "SYS PROFILE: ABHIRAL JAIN", type: "system" },
          { text: "  ROLE   : Full-Stack & ML Developer", type: "system" },
          { text: "  LEAD   : President at EvolVIT (prev. Research Team Lead)", type: "system" },
          { text: "  FOCUS  : Full-stack web apps, API automation (n8n), and applied ML", type: "system" },
        ]);
        break;

      case "experience":
      case "roles":
      case "career":
        setHistory((prev) => {
          const lines = experiences.flatMap((exp, idx) => [
            { text: `  [${idx + 1}] ${exp.organization} — ${exp.role} (${exp.period})`, type: "system" as const },
            { text: `      • ${exp.highlights[0] || exp.description}`, type: "system" as const },
          ]);
          return [
            ...prev,
            { text: "=================== CAREER & LEADERSHIP ===================", type: "system" },
            ...lines,
            { text: "===========================================================", type: "system" },
          ];
        });
        break;

      case "skills":
      case "stack":
        setHistory((prev) => [
          ...prev,
          { text: "=================== SOFTWARE STACK ===================", type: "system" },
          ...TECH_CATEGORIES.map((category) => ({
            text: `  ${category.title.toUpperCase().padEnd(22)} :: ${category.skills.join(", ")}`,
            type: "system" as const,
          })),
          { text: "======================================================", type: "system" },
        ]);
        break;

      case "projects":
        setHistory((prev) => {
          const lines = projects.map((p, idx) => `  [${idx + 1}] ${p.title} (${p.category})`);
          return [
            ...prev,
            { text: "FEATURED PROJECTS:", type: "system" },
            ...lines.map((l) => ({ text: l, type: "system" as const })),
            { text: "(Type 'project <num>' to print structural case study logs)", type: "system" },
          ];
        });
        break;

      case "project":
        const index = parseInt(args[0], 10) - 1;
        if (isNaN(index) || index < 0 || index >= projects.length) {
          setHistory((prev) => [
            ...prev,
            { text: "ERROR: Invalid project index. Usage: project <num>. Run 'projects' to check index.", type: "error" },
          ]);
        } else {
          const p = projects[index];
          setHistory((prev) => [
            ...prev,
            { text: `--------------------------------------------------------`, type: "system" },
            { text: `TITLE       : ${p.title}`, type: "system" },
            { text: `METRIC      : ${p.metrics || "Featured Project"}`, type: "system" },
            { text: `DESCRIPTION : ${p.description}`, type: "system" },
            { text: `STACK       : ${p.technologies.join(", ")}`, type: "system" },
            { text: `LINK        : ${p.project_url || "N/A"}`, type: "system" },
            { text: `DETAILS     : ${p.long_description || ""}`, type: "system" },
            { text: `--------------------------------------------------------`, type: "system" },
          ]);
        }
        break;

      case "hud": {
        setHistory((prev) => [
          ...prev,
          { text: "Telemetry HUD disabled: Focused on featured projects and coursework.", type: "system" },
        ]);
        break;
      }

      case "matrix":
        setIsMatrix(true);
        break;

      case "clear":
        setHistory([]);
        break;

      case "exit":
      case "close":
        gsap.to(drawerRef.current, {
          x: "100%",
          duration: 0.35,
          ease: "power3.in",
          onComplete: () => setIsOpen(false),
        });
        break;

      default:
        setHistory((prev) => [
          ...prev,
          { text: `ERROR: command not found: "${cmd}". Type "help" to see valid commands.`, type: "error" },
        ]);
    }
  };

  // Keyboard action parser inside terminal input including Tab-completion
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    playKeyPressSound();

    if (e.key === "Tab") {
      e.preventDefault();
      const current = inputValue.trim().toLowerCase();
      if (!current) return;

      const matching = ALL_COMMANDS.filter((c) => c.startsWith(current));
      if (matching.length === 1) {
        setInputValue(matching[0]);
      } else if (matching.length > 1) {
        setHistory((prev) => [
          ...prev,
          { text: `visitor@aj_os:~$ ${inputValue}`, type: "input" },
          { text: `Suggestions: ${matching.join("   ")}`, type: "system" },
        ]);
      }
      return;
    }

    if (e.key === "Enter") {
      runCommand(inputValue);
      setInputValue("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIndex = Math.min(historyIndex + 1, commandHistory.length - 1);
        setHistoryIndex(nextIndex);
        setInputValue(commandHistory[nextIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const nextIndex = historyIndex - 1;
      setHistoryIndex(nextIndex);
      if (nextIndex >= 0) {
        setInputValue(commandHistory[nextIndex]);
      } else {
        setInputValue("");
        setHistoryIndex(-1);
      }
    }
  };

  const handleClose = () => {
    gsap.to(drawerRef.current, {
      x: "100%",
      duration: 0.35,
      ease: "power3.in",
      onComplete: () => setIsOpen(false),
    });
  };

  useEffect(() => {
    const handleToggleEvent = () => {
      setIsOpen((prev) => !prev);
    };

    window.addEventListener("toggle-terminal", handleToggleEvent);
    return () => window.removeEventListener("toggle-terminal", handleToggleEvent);
  }, []);

  if (!isOpen) return null;

  return (
    <div
      ref={drawerRef}
      onClick={() => inputRef.current?.focus()}
      className="fixed top-0 right-0 h-[100dvh] w-full md:w-[620px] z-[100] bg-[#070708]/95 border-l border-borderDark backdrop-blur-md shadow-[0_0_80px_rgba(0,0,0,0.95)] flex flex-col font-mono text-[11px] text-zinc-400 select-none"
    >
      {/* Scanline CRT overlay filter */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.3)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] pointer-events-none z-10 opacity-30" />

      {/* MATRIX CANVAS */}
      {isMatrix && (
        <div className="absolute inset-0 z-20 cursor-pointer">
          <canvas ref={canvasRef} className="w-full h-full" />
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[9px] text-[#00e5ff] animate-pulse bg-[#070708]/80 px-3 py-1.5 border border-borderDark rounded tracking-widest uppercase">
            Click anywhere or press any key to exit Matrix screen
          </div>
        </div>
      )}

      {/* TERMINAL HEADER */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-borderDark bg-[#09090b] relative z-10">
        <div className="flex items-center space-x-2">
          <Terminal size={14} className="text-accent animate-pulse" />
          <span className="text-[10px] font-bold text-[#f5f5f7] tracking-widest uppercase">
            AJ_OS://COMMAND_DRAWER
          </span>
        </div>

        <div className="flex items-center space-x-2">
          {/* Audio toggle button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSoundEnabled(!soundEnabled);
            }}
            className={`p-1.5 rounded transition-all flex items-center gap-1 text-[10px] ${
              soundEnabled
                ? "bg-accent/20 text-accent border border-accent/30"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
            title={soundEnabled ? "Mute audio clicks" : "Enable mechanical key sound"}
          >
            {soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
            <span className="hidden sm:inline">{soundEnabled ? "AUDIO ON" : "MUTED"}</span>
          </button>

          {/* Close button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleClose();
            }}
            className="p-1 hover:bg-borderDark rounded text-zinc-500 hover:text-accent transition-all cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* CONSOLE DISPLAY LOG BUFFER */}
      <div className="flex-grow p-6 overflow-y-auto space-y-2 custom-scrollbar relative z-10">
        {history.map((line, idx) => {
          let colorClass = "text-zinc-400";
          if (line.type === "input") colorClass = "text-emerald-400 font-medium";
          else if (line.type === "error") colorClass = "text-red-400 font-semibold";
          else if (line.type === "system") colorClass = "text-[#00e5ff]/90";

          return (
            <div key={idx} className={`${colorClass} whitespace-pre-wrap break-words leading-relaxed`}>
              {line.text}
            </div>
          );
        })}
        <div ref={historyEndRef} />
      </div>

      {/* INPUT COMMAND FIELD */}
      <div className="p-4 border-t border-borderDark bg-[#09090b] flex items-center space-x-2 relative z-10">
        <span className="text-emerald-500 font-bold">visitor@aj_os:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type command (try 'whoami' or 'help')..."
          className="flex-grow bg-transparent border-none outline-none text-emerald-400 font-medium caret-[#00e5ff] w-full text-xs placeholder:text-zinc-600"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
        />
        <span className="text-[9px] text-zinc-600 hidden sm:inline">[Tab ⇥ Auto]</span>
      </div>
    </div>
  );
}
