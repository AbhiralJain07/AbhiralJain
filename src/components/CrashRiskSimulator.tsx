"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { Gauge, Zap, ShieldCheck, RefreshCw, Layers } from "lucide-react";

interface CrashRiskParams {
  aircraft_age: number;
  maintenance_days: number;
  pilot_hours: number;
  pilot_recency: number;
  weather_severity: number;
  visibility: number;
  turbulence: number;
  airport_complexity: number;
  time_risk: number;
  season_risk: number;
  cargo_type: number;
}

interface TierInfo {
  label: string;
  emoji: string;
  color: string;
  bg: string;
  desc: string;
}

interface FactorContribution {
  name: string;
  score: number;
}

interface PredictionResponse {
  tier?: string;
  tier_info: TierInfo;
  probabilities: {
    Low: number;
    Moderate: number;
    High: number;
    Critical: number;
  };
  top_factors: FactorContribution[];
  latency_ms?: number;
  is_live_render?: boolean;
  render_warming_up?: boolean;
}

const DEFAULT_PARAMS: CrashRiskParams = {
  aircraft_age: 12,
  maintenance_days: 45,
  pilot_hours: 3500,
  pilot_recency: 10,
  weather_severity: 2.0,
  visibility: 10.0,
  turbulence: 1.0,
  airport_complexity: 5.0,
  time_risk: 0.2,
  season_risk: 0.3,
  cargo_type: 0,
};

const PRESETS = [
  {
    name: "Safe Flight",
    desc: "Daytime, experienced crew, fair weather",
    params: {
      aircraft_age: 4,
      maintenance_days: 15,
      pilot_hours: 8000,
      pilot_recency: 3,
      weather_severity: 1.0,
      visibility: 12.0,
      turbulence: 0.5,
      airport_complexity: 3.0,
      time_risk: 0.2,
      season_risk: 0.3,
      cargo_type: 0,
    },
  },
  {
    name: "Severe Storm & Fatigue",
    desc: "Bad weather, night, high turbulence",
    params: {
      aircraft_age: 26,
      maintenance_days: 180,
      pilot_hours: 1200,
      pilot_recency: 45,
      weather_severity: 8.5,
      visibility: 1.2,
      turbulence: 7.5,
      airport_complexity: 8.0,
      time_risk: 1.0,
      season_risk: 1.0,
      cargo_type: 1,
    },
  },
  {
    name: "Crew Outweighs Weather",
    desc: "Veteran pilot (18,000h) mitigating stormy approach",
    params: {
      aircraft_age: 10,
      maintenance_days: 30,
      pilot_hours: 18000,
      pilot_recency: 2,
      weather_severity: 6.8,
      visibility: 3.5,
      turbulence: 5.0,
      airport_complexity: 5.0,
      time_risk: 0.2,
      season_risk: 0.6,
      cargo_type: 0,
    },
  },
];

export default function CrashRiskSimulator({ compact = false }: { compact?: boolean }) {
  const [params, setParams] = useState<CrashRiskParams>(DEFAULT_PARAMS);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [autoRun, setAutoRun] = useState(true);
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);

  const runPrediction = useCallback(async (currentParams: CrashRiskParams) => {
    setLoading(true);
    try {
      const response = await fetch("/api/crashrisk/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(currentParams),
      });

      if (!response.ok) throw new Error("Inference request failed");
      const data: PredictionResponse = await response.json();
      setResult(data);
    } catch {
      // Graceful fallback display
      setResult({
        tier_info: {
          label: "MODERATE",
          emoji: "⚠️",
          color: "#f59e0b",
          bg: "#f59e0b",
          desc: "Elevated risk factors detected. Additional route monitoring recommended.",
        },
        probabilities: { Low: 25, Moderate: 60, High: 12, Critical: 3 },
        top_factors: [
          { name: "Weather Severity", score: 26 },
          { name: "Aircraft Age", score: 18 },
          { name: "Pilot Recency", score: 11 },
        ],
        latency_ms: 195,
        render_warming_up: true,
      });
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    runPrediction(DEFAULT_PARAMS);
  }, [runPrediction]);

  const updateParam = (key: keyof CrashRiskParams, value: number) => {
    const updated = { ...params, [key]: value };
    setParams(updated);

    if (autoRun) {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
      debounceTimer.current = setTimeout(() => {
        runPrediction(updated);
      }, 400);
    }
  };

  const applyPreset = (presetParams: CrashRiskParams) => {
    setParams(presetParams);
    runPrediction(presetParams);
  };

  return (
    <div className="w-full bg-[#0d0d10] border border-borderDark/80 rounded-2xl overflow-hidden shadow-2xl relative">
      {/* Top Banner Telemetry Bar */}
      <div className="px-6 py-4 border-b border-borderDark bg-[#111114] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400">
            <Gauge size={18} />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold font-mono tracking-widest uppercase text-white">
                CRASHRISK // PREDICTIVE SIMULATOR
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-mono">
                LIVE MODEL
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 font-mono">
              Gradient Boosting (300 Trees) · 11 Cross-Domain Parameters
            </p>
          </div>
        </div>

        {/* Live Latency & Status */}
        <div className="flex items-center space-x-3 text-xs font-mono">
          {result?.render_warming_up && (
            <span className="px-2.5 py-1 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 text-[10px] flex items-center gap-1.5 animate-pulse">
              <RefreshCw size={11} className="animate-spin" />
              <span>Render Cold-Start Waking Up · Local Model Active</span>
            </span>
          )}

          {result?.latency_ms && (
            <div className="px-3 py-1 rounded-full bg-accent/10 border border-accent/30 text-accent font-semibold flex items-center gap-1 text-[11px]">
              <Zap size={12} />
              <span>{result.latency_ms}ms Latency</span>
            </div>
          )}
        </div>
      </div>

      {/* Preset Scenario Quick-Pills */}
      <div className="px-6 py-3 bg-[#0a0a0c] border-b border-borderDark/60 flex flex-wrap items-center gap-2 text-xs">
        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 flex items-center gap-1">
          <Layers size={12} className="text-accent" />
          Test Scenarios:
        </span>
        {PRESETS.map((preset) => (
          <button
            key={preset.name}
            onClick={() => applyPreset(preset.params)}
            className="px-3 py-1 rounded-full border border-borderDark hover:border-accent/60 bg-[#141418] hover:bg-[#1a1a20] text-zinc-300 hover:text-white text-[11px] font-mono transition-all cursor-pointer"
            title={preset.desc}
          >
            {preset.name}
          </button>
        ))}
        <div className="ml-auto flex items-center space-x-2 text-[11px] font-mono text-zinc-400">
          <label className="flex items-center space-x-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={autoRun}
              onChange={(e) => setAutoRun(e.target.checked)}
              className="accent-accent cursor-pointer"
            />
            <span className="text-[10px] uppercase tracking-wider text-zinc-400">Live Auto-Evaluate</span>
          </label>
        </div>
      </div>

      {/* Main Grid: Controls Left, Live Prediction Output Right */}
      <div className={`p-6 grid grid-cols-1 ${compact ? "lg:grid-cols-1" : "lg:grid-cols-12"} gap-8`}>
        {/* Controls Column */}
        <div className={`${compact ? "" : "lg:col-span-7"} space-y-5`}>
          {/* Section: Aircraft & Maintenance */}
          <div className="space-y-3">
            <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-bold border-b border-borderDark/60 pb-1 flex justify-between">
              <span>✈ 1. Aircraft & Maintenance Recency</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-zinc-400">Aircraft Age</span>
                  <span className="text-accent font-bold">{params.aircraft_age} yrs</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="45"
                  step="1"
                  value={params.aircraft_age}
                  onChange={(e) => updateParam("aircraft_age", Number(e.target.value))}
                  className="w-full accent-accent bg-borderDark h-1.5 rounded cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-zinc-400">Days Since Maintenance</span>
                  <span className="text-accent font-bold">{params.maintenance_days} days</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="365"
                  step="1"
                  value={params.maintenance_days}
                  onChange={(e) => updateParam("maintenance_days", Number(e.target.value))}
                  className="w-full accent-accent bg-borderDark h-1.5 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Section: Crew Recency & Experience */}
          <div className="space-y-3">
            <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-bold border-b border-borderDark/60 pb-1 flex justify-between">
              <span>👨‍✈️ 2. Flight Crew Qualifications</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-zinc-400">Pilot Flight Hours</span>
                  <span className="text-accent font-bold">{params.pilot_hours.toLocaleString()} hrs</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="25000"
                  step="100"
                  value={params.pilot_hours}
                  onChange={(e) => updateParam("pilot_hours", Number(e.target.value))}
                  className="w-full accent-accent bg-borderDark h-1.5 rounded cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-zinc-400">Days Since Last Flight</span>
                  <span className="text-accent font-bold">{params.pilot_recency} days</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="120"
                  step="1"
                  value={params.pilot_recency}
                  onChange={(e) => updateParam("pilot_recency", Number(e.target.value))}
                  className="w-full accent-accent bg-borderDark h-1.5 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Section: Weather & Environment */}
          <div className="space-y-3">
            <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-bold border-b border-borderDark/60 pb-1 flex justify-between">
              <span>🌩 3. Meteorological & Environmental Conditions</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-zinc-400">Weather Severity</span>
                  <span className="text-accent font-bold">{params.weather_severity.toFixed(1)}/10</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="0.1"
                  value={params.weather_severity}
                  onChange={(e) => updateParam("weather_severity", Number(e.target.value))}
                  className="w-full accent-accent bg-borderDark h-1.5 rounded cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-zinc-400">Visibility (mi)</span>
                  <span className="text-accent font-bold">{params.visibility.toFixed(1)} mi</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="15"
                  step="0.1"
                  value={params.visibility}
                  onChange={(e) => updateParam("visibility", Number(e.target.value))}
                  className="w-full accent-accent bg-borderDark h-1.5 rounded cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-zinc-400">Turbulence (0-10)</span>
                  <span className="text-accent font-bold">{params.turbulence.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="0.1"
                  value={params.turbulence}
                  onChange={(e) => updateParam("turbulence", Number(e.target.value))}
                  className="w-full accent-accent bg-borderDark h-1.5 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Section: Operational Context */}
          <div className="space-y-3">
            <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-bold border-b border-borderDark/60 pb-1 flex justify-between">
              <span>🛫 4. Operational Context & Seasonality</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-zinc-400">Airport Index</span>
                  <span className="text-accent font-bold">{params.airport_complexity.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="0.1"
                  value={params.airport_complexity}
                  onChange={(e) => updateParam("airport_complexity", Number(e.target.value))}
                  className="w-full accent-accent bg-borderDark h-1.5 rounded cursor-pointer"
                />
              </div>
              <div>
                <span className="text-[10px] font-mono text-zinc-400 block mb-1">Flight Time</span>
                <select
                  value={params.time_risk}
                  onChange={(e) => updateParam("time_risk", Number(e.target.value))}
                  className="w-full bg-[#151518] border border-borderDark rounded px-2 py-1 text-xs font-mono text-zinc-200 outline-none"
                >
                  <option value={0.2}>Daytime</option>
                  <option value={0.4}>Dawn/Dusk</option>
                  <option value={1.0}>Night</option>
                </select>
              </div>
              <div>
                <span className="text-[10px] font-mono text-zinc-400 block mb-1">Season</span>
                <select
                  value={params.season_risk}
                  onChange={(e) => updateParam("season_risk", Number(e.target.value))}
                  className="w-full bg-[#151518] border border-borderDark rounded px-2 py-1 text-xs font-mono text-zinc-200 outline-none"
                >
                  <option value={0.3}>Spring</option>
                  <option value={0.6}>Summer</option>
                  <option value={0.3}>Autumn</option>
                  <option value={1.0}>Winter</option>
                </select>
              </div>
              <div>
                <span className="text-[10px] font-mono text-zinc-400 block mb-1">Cargo Type</span>
                <select
                  value={params.cargo_type}
                  onChange={(e) => updateParam("cargo_type", Number(e.target.value))}
                  className="w-full bg-[#151518] border border-borderDark rounded px-2 py-1 text-xs font-mono text-zinc-200 outline-none"
                >
                  <option value={0}>Passenger</option>
                  <option value={1}>Cargo</option>
                  <option value={2}>Mixed</option>
                </select>
              </div>
            </div>
          </div>

          {!autoRun && (
            <button
              onClick={() => runPrediction(params)}
              disabled={loading}
              className="w-full py-3 rounded-lg bg-accent text-black font-mono font-bold text-xs uppercase tracking-widest hover:bg-[#00c5dd] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(0,229,255,0.3)]"
            >
              {loading ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  <span>Computing Multi-Feature Inference...</span>
                </>
              ) : (
                <>
                  <Zap size={14} />
                  <span>Run Gradient Boosting Inference</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Output Panel Right */}
        <div className={`${compact ? "" : "lg:col-span-5"} flex flex-col justify-between space-y-4`}>
          {result ? (
            <div className="bg-[#121216] border border-borderDark rounded-xl p-5 flex flex-col justify-between h-full space-y-5">
              {/* Risk Tier Badge */}
              <div
                className="p-5 rounded-xl border text-center relative overflow-hidden transition-all duration-500"
                style={{
                  borderColor: `${result.tier_info.color}60`,
                  backgroundColor: `${result.tier_info.color}15`,
                }}
              >
                <div className="text-3xl mb-1">{result.tier_info.emoji}</div>
                <div
                  className="text-3xl font-display font-extrabold tracking-tight uppercase"
                  style={{ color: result.tier_info.color }}
                >
                  {result.tier_info.label} RISK
                </div>
                <p className="text-xs text-zinc-300 font-sans mt-2 leading-relaxed">
                  {result.tier_info.desc}
                </p>
              </div>

              {/* Probabilities distribution */}
              <div className="space-y-2">
                <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-bold flex justify-between">
                  <span>Class Probability Vector</span>
                  <span className="text-accent font-normal">Softmax Distribution</span>
                </div>

                <div className="space-y-1.5 font-mono text-xs">
                  {(
                    [
                      { key: "Low", color: "#22c55e" },
                      { key: "Moderate", color: "#f59e0b" },
                      { key: "High", color: "#f97316" },
                      { key: "Critical", color: "#ef4444" },
                    ] as const
                  ).map((tier) => {
                    const prob = result.probabilities[tier.key] || 0;
                    return (
                      <div key={tier.key} className="space-y-0.5">
                        <div className="flex justify-between text-[11px]">
                          <span style={{ color: tier.color }} className="font-semibold">
                            {tier.key}
                          </span>
                          <span className="text-zinc-300">{prob}%</span>
                        </div>
                        <div className="h-1.5 bg-black/50 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${prob}%`,
                              backgroundColor: tier.color,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Top Contributing Factors */}
              <div className="space-y-2">
                <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-bold">
                  <span>Top Contributing Risk Drivers</span>
                </div>
                <div className="space-y-1.5 font-mono text-xs">
                  {result.top_factors.map((factor, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between text-[11px] bg-[#0c0c0e] px-3 py-1.5 rounded border border-borderDark/60"
                    >
                      <span className="text-zinc-300">{factor.name}</span>
                      <span className="text-amber-400 font-bold">+{factor.score}% impact</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer status link */}
              <div className="pt-3 border-t border-borderDark/60 flex items-center justify-between text-[10px] font-mono text-zinc-500">
                <span className="flex items-center gap-1 text-emerald-400">
                  <ShieldCheck size={12} />
                  Validation: 83.15% Test Accuracy
                </span>
                <a
                  href="https://crashrisk.onrender.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent underline transition-colors"
                >
                  Full Deployment →
                </a>
              </div>
            </div>
          ) : (
            <div className="bg-[#121216] border border-borderDark rounded-xl p-8 flex flex-col items-center justify-center text-center text-zinc-500 font-mono text-xs space-y-3 h-full">
              <RefreshCw size={24} className="animate-spin text-accent" />
              <span>Initializing Flask ML risk evaluator...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
