"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { Terminal, Cpu, Activity, X, ChevronUp, ChevronDown, Sparkles } from "lucide-react";
import gsap from "gsap";
import { predictArchetype, ArchetypeType } from "@/lib/classifierModel";

interface Log {
  time: string;
  msg: string;
}

export default function AnalyticsHUD() {
  const [isOpen, setIsOpen] = useState(false);
  const [logs, setLogs] = useState<Log[]>([]);

  // Sensory States
  const [cursorVelocity, setCursorVelocity] = useState(0);
  const [maxCursorVelocity, setMaxCursorVelocity] = useState(0);
  const [scrollDepth, setScrollDepth] = useState(0);
  const [scrollVelocity, setScrollVelocity] = useState(0);
  const [hoverCount, setHoverCount] = useState({ visual: 0, tech: 0, nav: 0 });
  const [dwellTime, setDwellTime] = useState(0);
  const [idleRatio, setIdleRatio] = useState(0);

  // Manual override vs Auto Model inference
  const [manualOverride, setManualOverride] = useState<ArchetypeType | null>(null);

  // Model Probability States
  const [probabilities, setProbabilities] = useState<Record<ArchetypeType, number>>({
    EXPLORER: 100,
    RECRUITER: 0,
    DESIGNER: 0,
    ENGINEER: 0,
  });
  const [activeArchetype, setActiveArchetype] = useState<ArchetypeType>("EXPLORER");

  // Telemetry references
  const lastMousePos = useRef({ x: 0, y: 0, time: Date.now() });
  const mouseVelocityBuffer = useRef<number[]>([]);
  const lastScrollTop = useRef(0);
  const lastScrollTime = useRef(Date.now());
  const lastActivityTime = useRef(Date.now());
  const totalIdleTime = useRef(0);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Helper to add live terminal logs
  const addLog = useCallback((msg: string) => {
    const now = new Date();
    const timeStr = now.toTimeString().split(" ")[0];
    setLogs((prev) => {
      const updated = [...prev, { time: timeStr, msg }];
      return updated.slice(-15);
    });
  }, []);

  // Scroll to bottom of terminal when logs update
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  // Initial setup logs
  useEffect(() => {
    addLog("SYS: LOGISTIC REGRESSION SOFTMAX ENGINE LOADED");
    addLog("SYS: SENSORS ACTIVE (9 SENSORY CHANNELS)");
    addLog("SYS: WEIGHTS CONVERGED (2000 SESSIONS)");
    addLog("SYS: PREDICTING BASELINE -> EXPLORER (100%)");
  }, [addLog]);

  // Tracking sensors
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      const dt = (now - lastMousePos.current.time) / 1000;
      lastActivityTime.current = now;

      if (dt > 0.01) {
        const dx = e.clientX - lastMousePos.current.x;
        const dy = e.clientY - lastMousePos.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const velocity = Math.round(dist / dt);

        mouseVelocityBuffer.current.push(velocity);
        if (mouseVelocityBuffer.current.length > 10) {
          mouseVelocityBuffer.current.shift();
        }
        const avgVel = Math.round(
          mouseVelocityBuffer.current.reduce((a, b) => a + b, 0) /
            mouseVelocityBuffer.current.length
        );

        setCursorVelocity(avgVel);
        if (avgVel > maxCursorVelocity) {
          setMaxCursorVelocity(avgVel);
          if (avgVel > 1800) {
            addLog(`TRIG: SPEED_PEAK_DETECTED (${avgVel} px/s)`);
          }
        }
      }

      lastMousePos.current = { x: e.clientX, y: e.clientY, time: now };
    };

    const handleScroll = () => {
      const now = Date.now();
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const depthPercent = docHeight > 0 ? Math.round((scrollTop / docHeight) * 100) : 0;
      setScrollDepth(depthPercent);

      const dt = (now - lastScrollTime.current) / 1000;
      lastActivityTime.current = now;

      if (dt > 0.02) {
        const dy = Math.abs(scrollTop - lastScrollTop.current);
        const speed = Math.round(dy / dt);
        setScrollVelocity(speed);

        if (speed > 1200) {
          addLog("TRIG: FAST_SCROLL_BURST");
        }
      }

      lastScrollTop.current = scrollTop;
      lastScrollTime.current = now;
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const isNav = target.closest("a, button, [role='button'], .nav-link, [download]");
      const isTech = target.closest(".skill-tag, [data-tech], code, .tech-badge");
      const isVisual = target.closest("canvas, [data-cursor], img, .project-row, .perspective-card");

      if (isTech) {
        setHoverCount((prev) => ({ ...prev, tech: prev.tech + 1 }));
        const text = target.textContent?.trim().slice(0, 15) || "tag";
        addLog(`HOVER: Tech Entity "${text}"`);
      } else if (isVisual) {
        setHoverCount((prev) => ({ ...prev, visual: prev.visual + 1 }));
        const label = target.closest(".project-row") ? "Project Row" : target.tagName.toLowerCase();
        addLog(`HOVER: Visual Media (${label})`);
      } else if (isNav) {
        setHoverCount((prev) => ({ ...prev, nav: prev.nav + 1 }));
        addLog("HOVER: Navigation / Resume element");
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, [maxCursorVelocity, addLog]);

  // Dwell & Idle decay loop
  useEffect(() => {
    const timer = setInterval(() => {
      setDwellTime((prev) => prev + 1);

      const now = Date.now();
      const elapsedSinceActivity = (now - lastActivityTime.current) / 1000;
      if (elapsedSinceActivity > 3.0) {
        totalIdleTime.current += 1;
      }

      setDwellTime((prevDwell) => {
        const ratio = prevDwell > 0 ? Math.round((totalIdleTime.current / prevDwell) * 100) : 0;
        setIdleRatio(ratio);
        return prevDwell;
      });

      setScrollVelocity((prev) => Math.max(0, Math.round(prev * 0.5)));
      setCursorVelocity((prev) => Math.max(0, Math.round(prev * 0.75)));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Trained ML Inference Loop (runs every 1.5 seconds)
  useEffect(() => {
    const inferenceTimer = setInterval(() => {
      if (manualOverride) return;

      const prediction = predictArchetype({
        cursorVelocity,
        scrollDepth,
        scrollVelocity,
        dwellTime,
        idleRatio,
        hoverCount,
      });

      setProbabilities(prediction.probabilities);

      if (prediction.activeArchetype !== activeArchetype) {
        setActiveArchetype(prediction.activeArchetype);
        addLog(`MODEL: PRED_SHIFT -> ${prediction.activeArchetype} (${prediction.confidence}%)`);
      }
    }, 1500);

    return () => clearInterval(inferenceTimer);
  }, [
    cursorVelocity,
    scrollDepth,
    scrollVelocity,
    dwellTime,
    idleRatio,
    hoverCount,
    activeArchetype,
    manualOverride,
    addLog,
  ]);

  // Synchronize telemetry with window and dispatch custom events
  useEffect(() => {
    if (typeof window !== "undefined") {
      (window as unknown as { __visitorTelemetry: unknown }).__visitorTelemetry = {
        activeArchetype,
        probabilities,
        hoverCount,
        cursorVelocity,
        scrollDepth,
        idleRatio,
        dwellTime,
        manualOverride,
      };

      window.dispatchEvent(
        new CustomEvent("archetype-change", {
          detail: { activeArchetype, isManual: !!manualOverride },
        })
      );
    }
  }, [activeArchetype, probabilities, hoverCount, cursorVelocity, scrollDepth, idleRatio, dwellTime, manualOverride]);

  // GSAP animation for slide-in / scale-up on toggle
  useEffect(() => {
    if (isOpen) {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, scale: 0.9, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: "power4.out" }
      );
    }
  }, [isOpen]);

  const selectManualArchetype = (archetype: ArchetypeType | null) => {
    setManualOverride(archetype);
    if (archetype) {
      setActiveArchetype(archetype);
      setProbabilities({
        EXPLORER: archetype === "EXPLORER" ? 95 : 2,
        RECRUITER: archetype === "RECRUITER" ? 95 : 2,
        DESIGNER: archetype === "DESIGNER" ? 95 : 2,
        ENGINEER: archetype === "ENGINEER" ? 95 : 2,
      });
      addLog(`MANUAL: FORCED_MODE -> ${archetype}`);
    } else {
      addLog("MANUAL: RESUMED_AUTO_INFERENCE");
    }
  };

  const getThemeColor = (type: ArchetypeType) => {
    switch (type) {
      case "RECRUITER":
        return "#ffb300"; // Warm Amber
      case "DESIGNER":
        return "#10b981"; // Emerald
      case "ENGINEER":
        return "#d500f9"; // Violet / Pink
      default:
        return "#00e5ff"; // Electric Cyan
    }
  };

  const getArchetypeMeta = (type: ArchetypeType) => {
    switch (type) {
      case "RECRUITER":
        return {
          title: "Speed Recruiter",
          desc: "Targeted scans, checking verified metrics, career milestones, and CV. Homepage content adapts: Metrics grid and verified highlights moved to top with sticky CV download.",
        };
      case "DESIGNER":
        return {
          title: "Visual Designer",
          desc: "Browsing behavior focuses on aesthetic craftsmanship, depth, and spatial canvases. Homepage content adapts: 3D interactive particle sphere and hero visual unlocked.",
        };
      case "ENGINEER":
        return {
          title: "Systems Architect",
          desc: "High interest in technical tags, case studies, and engineering architecture. Homepage content adapts: Microservices topology diagrams, stack matrices, and live risk simulator expanded.",
        };
      default:
        return {
          title: "Balanced Explorer",
          desc: "Standard exploration mode with balanced presentation across hero, featured projects, biography, and interactive directory.",
        };
    }
  };

  const activeMeta = getArchetypeMeta(activeArchetype);
  const themeColor = getThemeColor(activeArchetype);

  return (
    <>
      {/* 1. COLLAPSED BADGE (BOTTOM LEFT) */}
      {!isOpen && (
        <div className="fixed bottom-6 left-6 z-[99] hidden md:block">
          <button
            onClick={() => setIsOpen(true)}
            className="flex items-center space-x-3 px-4 py-2.5 rounded-full border border-borderDark bg-[#0c0c0e]/90 backdrop-blur-md hover:border-[#00e5ff]/50 shadow-2xl transition-all duration-300 group cursor-pointer"
            title="Open Behavioral ML Classifier HUD"
          >
            {/* Pulsing indicator */}
            <span className="relative flex h-2.5 w-2.5">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                style={{ backgroundColor: themeColor }}
              />
              <span
                className="relative inline-flex rounded-full h-2.5 w-2.5"
                style={{ backgroundColor: themeColor }}
              />
            </span>

            <span className="text-[10px] font-mono uppercase tracking-widest text-[#f5f5f7] font-semibold group-hover:text-accent transition-colors flex items-center gap-1.5">
              <Cpu size={12} className="text-accent" />
              <span>CLASSIFIER: {activeMeta.title} ({probabilities[activeArchetype]}%)</span>
              {manualOverride && (
                <span className="px-1.5 py-0.2 rounded bg-accent/20 text-accent text-[9px]">MANUAL</span>
              )}
            </span>

            <ChevronUp size={12} className="text-zinc-500 group-hover:text-accent transition-colors" />
          </button>
        </div>
      )}

      {/* 2. EXPANDED HUD SIDE-PANEL */}
      {isOpen && (
        <div className="fixed bottom-6 left-6 z-[99] w-[360px] md:w-[395px] hidden md:block">
          <div
            ref={panelRef}
            className="bg-[#0b0b0c]/95 border rounded-xl backdrop-blur-xl shadow-[0_0_60px_rgba(0,0,0,0.9)] p-5 flex flex-col font-mono text-[11px] leading-relaxed tracking-wider text-zinc-400 select-none overflow-hidden relative max-h-[90vh] overflow-y-auto custom-scrollbar"
            style={{ borderColor: `${themeColor}40` }}
          >
            {/* Ambient Accent Glow Header */}
            <div
              className="absolute top-0 left-0 w-full h-[2px] shadow-[0_2px_15px_rgba(0,229,255,0.7)]"
              style={{ backgroundColor: themeColor }}
            />

            {/* PANEL HEADER */}
            <div className="flex items-center justify-between pb-3 border-b border-borderDark mb-3">
              <div className="flex items-center space-x-2">
                <Cpu size={14} className="text-accent animate-pulse" />
                <div>
                  <div className="text-[11px] font-bold text-[#f5f5f7] tracking-widest uppercase">
                    BEHAVIORAL ML ENGINE
                  </div>
                  <div className="text-[9px] text-zinc-500 font-mono">
                    Softmax Logistic Regression · 9 Sensory Channels
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-borderDark rounded text-zinc-400 hover:text-white transition-all cursor-pointer"
                aria-label="Close HUD"
              >
                <X size={14} />
              </button>
            </div>

            {/* INTERACTIVE MODE SELECTOR */}
            <div className="mb-4 bg-[#121215] p-2.5 rounded-lg border border-borderDark/80">
              <div className="flex items-center justify-between text-[9px] uppercase tracking-wider text-zinc-400 font-bold mb-2">
                <span className="flex items-center gap-1">
                  <Sparkles size={11} className="text-accent" />
                  Test Archetype UI Reactions:
                </span>
                {manualOverride ? (
                  <button
                    onClick={() => selectManualArchetype(null)}
                    className="text-accent hover:underline text-[9px] font-semibold cursor-pointer"
                  >
                    Reset Auto
                  </button>
                ) : (
                  <span className="text-emerald-400 font-semibold text-[9px]">● LIVE AUTO</span>
                )}
              </div>
              <div className="grid grid-cols-4 gap-1">
                {(["EXPLORER", "RECRUITER", "DESIGNER", "ENGINEER"] as ArchetypeType[]).map((arch) => {
                  const isSelected = activeArchetype === arch;
                  const color = getThemeColor(arch);
                  return (
                    <button
                      key={arch}
                      onClick={() => selectManualArchetype(arch)}
                      className={`px-1.5 py-1.5 rounded text-[9px] font-mono uppercase tracking-wider transition-all border text-center cursor-pointer ${
                        isSelected
                          ? "bg-white/10 font-bold shadow-sm"
                          : "bg-black/30 border-borderDark text-zinc-500 hover:text-zinc-300"
                      }`}
                      style={{
                        borderColor: isSelected ? color : undefined,
                        color: isSelected ? color : undefined,
                      }}
                    >
                      {arch.slice(0, 4)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CLASSIFICATION OUTPUT */}
            <div
              className="bg-[#0f0f12] rounded-lg border p-3.5 mb-4 relative"
              style={{ borderColor: `${themeColor}30` }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[9px] uppercase font-bold text-zinc-500 tracking-widest">
                  [ PREDICTED ARCHETYPE ]
                </span>
                <span className="text-[9px] text-zinc-400 font-mono">
                  Conf: {probabilities[activeArchetype]}%
                </span>
              </div>
              <div
                className="text-base font-extrabold uppercase tracking-wider mb-2 flex items-center gap-2"
                style={{ color: themeColor }}
              >
                <span>&gt;&gt;</span>
                <span>{activeMeta.title}</span>
              </div>

              {/* Confidence bars */}
              <div className="space-y-1.5 mb-2.5">
                {(["EXPLORER", "RECRUITER", "DESIGNER", "ENGINEER"] as ArchetypeType[]).map((key) => {
                  const value = probabilities[key] || 0;
                  const isCurrent = key === activeArchetype;
                  const barColor = getThemeColor(key);
                  return (
                    <div key={key} className="flex items-center text-[9px] space-x-2">
                      <span className={`w-16 uppercase ${isCurrent ? "text-[#f5f5f7] font-semibold" : "text-zinc-600"}`}>
                        {key}
                      </span>
                      <div className="flex-grow h-1.5 bg-borderDark rounded-sm overflow-hidden relative">
                        <div
                          className="h-full transition-all duration-500"
                          style={{
                            width: `${value}%`,
                            backgroundColor: barColor,
                            opacity: isCurrent ? 1 : 0.45,
                          }}
                        />
                      </div>
                      <span className={`w-8 text-right font-mono ${isCurrent ? "text-[#f5f5f7] font-semibold" : "text-zinc-600"}`}>
                        {value}%
                      </span>
                    </div>
                  );
                })}
              </div>

              <p className="text-[10px] text-zinc-400 leading-relaxed font-sans border-t border-borderDark/60 pt-2">
                {activeMeta.desc}
              </p>
            </div>

            {/* SENSED TELEMETRY */}
            <div className="space-y-2.5 mb-4 bg-[#0a0a0d] p-3 rounded-lg border border-borderDark">
              <div className="text-[9px] uppercase font-bold text-zinc-500 tracking-wider flex items-center justify-between">
                <span className="flex items-center gap-1">
                  <Activity size={10} className="text-accent" />
                  Sensory Inputs Feed
                </span>
                <span className="text-[9px] text-zinc-500">9 Channels</span>
              </div>

              {/* Cursor speed */}
              <div className="space-y-1">
                <div className="flex justify-between text-[10px]">
                  <span>CURSOR_VELOCITY:</span>
                  <span className="text-[#f5f5f7] font-semibold font-mono">{cursorVelocity} px/s</span>
                </div>
                <div className="h-1 bg-borderDark rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent transition-all duration-150"
                    style={{ width: `${Math.min(100, (cursorVelocity / 2000) * 100)}%` }}
                  />
                </div>
              </div>

              {/* Scroll depth */}
              <div className="space-y-1">
                <div className="flex justify-between text-[10px]">
                  <span>SCROLL_DEPTH / SPEED:</span>
                  <span className="text-[#f5f5f7] font-semibold font-mono">{scrollDepth}% / {scrollVelocity} px/s</span>
                </div>
                <div className="h-1 bg-borderDark rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent transition-all duration-300"
                    style={{ width: `${scrollDepth}%` }}
                  />
                </div>
              </div>

              {/* Hover count */}
              <div className="space-y-1">
                <div className="flex justify-between text-[10px]">
                  <span>HOVER_DENSITY:</span>
                  <span className="text-[#f5f5f7] font-mono text-[9px]">
                    vis:{hoverCount.visual} | tech:{hoverCount.tech} | nav:{hoverCount.nav}
                  </span>
                </div>
                <div className="h-1 bg-borderDark rounded-full overflow-hidden flex">
                  {(() => {
                    const total = hoverCount.visual + hoverCount.tech + hoverCount.nav;
                    if (total === 0) return <div className="w-0 bg-transparent" />;
                    return (
                      <>
                        <div
                          className="h-full bg-[#10b981] transition-all duration-300"
                          style={{ width: `${(hoverCount.visual / total) * 100}%` }}
                        />
                        <div
                          className="h-full bg-[#d500f9] transition-all duration-300"
                          style={{ width: `${(hoverCount.tech / total) * 100}%` }}
                        />
                        <div
                          className="h-full bg-[#ffb300] transition-all duration-300"
                          style={{ width: `${(hoverCount.nav / total) * 100}%` }}
                        />
                      </>
                    );
                  })()}
                </div>
              </div>

              {/* Time & Idle */}
              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-borderDark/40 text-[9px]">
                <div className="flex justify-between">
                  <span>SESSION_TIME:</span>
                  <span className="text-[#f5f5f7] font-mono">{dwellTime}s</span>
                </div>
                <div className="flex justify-between">
                  <span>IDLE_RATIO:</span>
                  <span className="text-[#f5f5f7] font-mono">{idleRatio}%</span>
                </div>
              </div>
            </div>

            {/* LOG TERMINAL */}
            <div className="space-y-1.5 flex flex-col flex-grow">
              <div className="text-[9px] uppercase font-bold text-zinc-500 flex items-center gap-1">
                <Terminal size={10} className="text-emerald-500" />
                [ Classification Stream Logs ]
              </div>
              <div className="bg-[#050506] border border-borderDark rounded p-2 h-20 overflow-y-auto font-mono text-[9px] text-emerald-400/90 space-y-1 custom-scrollbar">
                {logs.map((log, index) => (
                  <div key={index} className="flex space-x-1.5 items-start">
                    <span className="text-zinc-600">[{log.time}]</span>
                    <span className="break-all">{log.msg}</span>
                  </div>
                ))}
                <div ref={terminalEndRef} />
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="mt-3 py-1.5 border border-borderDark hover:border-accent bg-[#0c0c0e] text-[9px] text-center text-zinc-400 hover:text-accent font-bold uppercase transition-all rounded-lg flex items-center justify-center gap-1 cursor-pointer"
            >
              <ChevronDown size={12} />
              COLLAPSE DASHBOARD
            </button>
          </div>
        </div>
      )}
    </>
  );
}
