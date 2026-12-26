"use client";

import React, { useState, useEffect, useRef } from "react";
import { Terminal, X, Volume2, VolumeX } from "lucide-react";
import { getProjects, Project } from "@/lib/data";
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
    { text: "AJ_OS [Version 1.05.26 - Production Build]", type: "system" },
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
          { text: "  projects   - Query verified production architectures.", type: "system" },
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
          { text: "SYS IDENTITY: ABHIRAL JAIN", type: "system" },
          { text: "  ROLE         : AI/ML Engineer & Full-Stack Developer", type: "system" },
          { text: "  AFFILIATION  : Lead Researcher & Development Lead at EvolVIT", type: "system" },
          { text: "  EDUCATION    : B.Tech CSE (AI & ML), VIT Bhopal University (2024 - 2028)", type: "system" },
          { text: "  CORE METRICS : DPDP 2023 Compliant Systems • Sub-200ms ML Inference", type: "system" },
          { text: "  STATUS       : Available for select engineering & research roles", type: "system" },
        ]);
        break;

      case "contact":
      case "email":
        setHistory((prev) => [
          ...prev,
          { text: "DIRECT CONTACT CHANNELS:", type: "system" },
          { text: "  EMAIL    : jainabhiral7@gmail.com", type: "system" },
          { text: "  LINKEDIN : https://linkedin.com/in/jainabhiral", type: "system" },
          { text: "  GITHUB   : https://github.com/AbhiralJain07", type: "system" },
          { text: "  PORTFOLIO: https://abhiral-jain.vercel.app", type: "system" },
        ]);
        break;

      case "resume":
      case "cv":
        if (typeof window !== "undefined") {
          window.open("/Abhiral_Jain_Resume.pdf", "_blank");
        }
        setHistory((prev) => [
          ...prev,
          { text: "FETCHING RESUME: Opening /Abhiral_Jain_Resume.pdf...", type: "system" },
          { text: "  CANDIDATE  : Abhiral Jain", type: "system" },
          { text: "  EDUCATION  : B.Tech CSE (AI & ML), VIT Bhopal University (2024-2028)", type: "system" },
          { text: "  LEADERSHIP : Lead Researcher & Development Lead (EvolVIT)", type: "system" },
          { text: "  INTERNSHIPS: Software Dev Intern (WEWIN), Full Stack Intern (Datatrack)", type: "system" },
          { text: "  PDF STATUS : Download triggered / Opened in browser tab.", type: "system" },
        ]);
        break;

      case "about":
        setHistory((prev) => [
          ...prev,
          { text: "SYS PROFILE: ABHIRAL JAIN", type: "system" },
          { text: "  ROLE   : AI/ML Engineer & Full-Stack Developer", type: "system" },
          { text: "  TEAMS  : Lead Researcher & Development Lead at EvolVIT", type: "system" },
          { text: "  FOCUS  : DPDP 2023 microservices, sub-200ms machine learning pipelines", type: "system" },
          { text: "  MISSION: Bridging low-level data engineering with visually premium layouts.", type: "system" },
        ]);
        break;

      case "experience":
      case "roles":
      case "career":
        setHistory((prev) => [
          ...prev,
          { text: "=================== CAREER & LEADERSHIP ===================", type: "system" },
          { text: "  [1] EvolVIT — Lead Researcher & Development Lead (Aug 2024 — Present)", type: "system" },
          { text: "      • Microservices architecture, n8n event pipelines, sub-200ms ML inference", type: "system" },
          { text: "      • Mentored developers and placed 50+ peers into verified tech internships", type: "system" },
          { text: "  [2] WEWIN — Software Development Intern (May 2025 - June 2025)", type: "system" },
          { text: "      • Built modular Express/Node.js REST APIs and reduced latency bottlenecks", type: "system" },
          { text: "  [3] Datatrack — Full Stack Web Intern (April 2025 — June 2025)", type: "system" },
          { text: "      • Real-time data telemetry dashboards, PostgreSQL indexing optimization", type: "system" },
          { text: "===========================================================", type: "system" },
        ]);
        break;

      case "skills":
      case "stack":
        setHistory((prev) => [
          ...prev,
          { text: "=================== SOFTWARE STACK ===================", type: "system" },
          { text: "  FRONT-END  :: TypeScript, JavaScript, Next.js 14, React 18, GSAP, Three.js", type: "system" },
          { text: "  BACK-END   :: Node.js, Express, Python, Flask, ASP.NET Core, n8n Automation", type: "system" },
          { text: "  DATABASE   :: PostgreSQL, MongoDB, Redis, Entity Framework Core", type: "system" },
          { text: "  ML ENGINE  :: Scikit-Learn, NumPy, Pandas, Gradient Boosting, InsightFace", type: "system" },
          { text: "  CORE ARCH  :: JWT, RBAC security, DPDP compliance, Microservice isolation", type: "system" },
          { text: "======================================================", type: "system" },
        ]);
        break;

      case "projects":
        setHistory((prev) => {
          const lines = projects.map((p, idx) => `  [${idx + 1}] ${p.title} (${p.category})`);
          return [
            ...prev,
            { text: "SHOWCASING VERIFIED FLAGSHIP ARCHITECTURES:", type: "system" },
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
            { text: `METRIC      : ${p.metrics || "Production Verified"}`, type: "system" },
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
          { text: "Telemetry HUD disabled: Focused on verified production systems and research.", type: "system" },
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
      className="fixed top-0 right-0 h-screen w-full md:w-[620px] z-[100] bg-[#070708]/95 border-l border-borderDark backdrop-blur-md shadow-[0_0_80px_rgba(0,0,0,0.95)] flex flex-col font-mono text-[11px] text-zinc-400 select-none"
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
