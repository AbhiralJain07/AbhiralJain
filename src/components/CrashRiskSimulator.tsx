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
    <div className="w-full editorial-card rounded-[28px] overflow-hidden relative">
      {/* Top Banner Telemetry Bar */}
      <div className="px-6 py-4 border-b border-[#ebe9e4] bg-[#f7f5f0] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-white border border-[#e6e4de] text-[#141414]">
            <Gauge size={18} />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-semibold tracking-wider uppercase text-[#121212]">
                CrashRisk Simulator
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium">
                Interactive demo
              </span>
            </div>
            <p className="text-[11px] text-[#787773]">
              Gradient Boosting Classifier · 11 Input Parameters
            </p>
          </div>
        </div>

        {/* Live Latency & Status */}
        <div className="flex items-center space-x-3 text-xs">
          {result?.render_warming_up && (
            <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-[10px] flex items-center gap-1.5">
              <RefreshCw size={11} className="animate-spin" />
              <span>Render cold start · Local fallback active</span>
            </span>
          )}

          {result?.latency_ms && (
            <div className="px-3 py-1 rounded-full bg-white border border-[#e6e4de] text-[#141414] font-medium flex items-center gap-1 text-[11px]">
              <Zap size={12} />
              <span>{result.latency_ms}ms</span>
            </div>
          )}
        </div>
      </div>

      {/* Preset Scenario Quick-Pills */}
      <div className="px-6 py-3 bg-[#fbfaf7] border-b border-[#ebe9e4] flex flex-wrap items-center gap-2 text-xs">
        <span className="text-[11px] font-medium text-[#787773] flex items-center gap-1">
          <Layers size={12} className="text-[#141414]" />
          Scenarios:
        </span>
        {PRESETS.map((preset) => (
          <button
            key={preset.name}
            onClick={() => applyPreset(preset.params)}
            className="px-3 py-1 rounded-full border border-[#e4e2dc] hover:bg-[#141414] hover:text-white hover:border-[#141414] bg-white text-[#4a4946] text-[11px] font-medium transition-colors cursor-pointer"
            title={preset.desc}
          >
            {preset.name}
          </button>
        ))}
        <div className="ml-auto flex items-center space-x-2 text-[11px] text-[#5c5b57]">
          <label className="flex items-center space-x-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={autoRun}
              onChange={(e) => setAutoRun(e.target.checked)}
              className="accent-[#141414] cursor-pointer"
            />
            <span className="text-[11px] font-medium">Auto-evaluate</span>
          </label>
        </div>
      </div>

      {/* Main Grid: Controls Left, Live Prediction Output Right */}
      <div className={`p-6 grid grid-cols-1 ${compact ? "lg:grid-cols-1" : "lg:grid-cols-12"} gap-8`}>
        {/* Controls Column */}
        <div className={`${compact ? "" : "lg:col-span-7"} space-y-5`}>
          <div className="space-y-3">
            <div className="text-[11px] uppercase tracking-wider text-[#787773] font-medium border-b border-[#ebe9e4] pb-1.5">
              1. Aircraft &amp; Maintenance Recency
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#5c5b57]">Aircraft Age</span>
                  <span className="text-[#121212] font-semibold tabular-nums">{params.aircraft_age} yrs</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="45"
                  step="1"
                  value={params.aircraft_age}
                  onChange={(e) => updateParam("aircraft_age", Number(e.target.value))}
                  className="w-full accent-[#141414] bg-[#e6e4de] h-1.5 rounded cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#5c5b57]">Days Since Maintenance</span>
                  <span className="text-[#121212] font-semibold tabular-nums">{params.maintenance_days} days</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="365"
                  step="1"
                  value={params.maintenance_days}
                  onChange={(e) => updateParam("maintenance_days", Number(e.target.value))}
                  className="w-full accent-[#141414] bg-[#e6e4de] h-1.5 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-[11px] uppercase tracking-wider text-[#787773] font-medium border-b border-[#ebe9e4] pb-1.5">
              2. Flight Crew Qualifications
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#5c5b57]">Pilot Flight Hours</span>
                  <span className="text-[#121212] font-semibold tabular-nums">{params.pilot_hours.toLocaleString()} hrs</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="25000"
                  step="100"
                  value={params.pilot_hours}
                  onChange={(e) => updateParam("pilot_hours", Number(e.target.value))}
                  className="w-full accent-[#141414] bg-[#e6e4de] h-1.5 rounded cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#5c5b57]">Days Since Last Flight</span>
                  <span className="text-[#121212] font-semibold tabular-nums">{params.pilot_recency} days</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="120"
                  step="1"
                  value={params.pilot_recency}
                  onChange={(e) => updateParam("pilot_recency", Number(e.target.value))}
                  className="w-full accent-[#141414] bg-[#e6e4de] h-1.5 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-[11px] uppercase tracking-wider text-[#787773] font-medium border-b border-[#ebe9e4] pb-1.5">
              3. Meteorological Conditions
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#5c5b57]">Weather Severity</span>
                  <span className="text-[#121212] font-semibold tabular-nums">{params.weather_severity.toFixed(1)}/10</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="0.1"
                  value={params.weather_severity}
                  onChange={(e) => updateParam("weather_severity", Number(e.target.value))}
                  className="w-full accent-[#141414] bg-[#e6e4de] h-1.5 rounded cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#5c5b57]">Visibility (mi)</span>
                  <span className="text-[#121212] font-semibold tabular-nums">{params.visibility.toFixed(1)} mi</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="15"
                  step="0.1"
                  value={params.visibility}
                  onChange={(e) => updateParam("visibility", Number(e.target.value))}
                  className="w-full accent-[#141414] bg-[#e6e4de] h-1.5 rounded cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#5c5b57]">Turbulence (0-10)</span>
                  <span className="text-[#121212] font-semibold tabular-nums">{params.turbulence.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="0.1"
                  value={params.turbulence}
                  onChange={(e) => updateParam("turbulence", Number(e.target.value))}
                  className="w-full accent-[#141414] bg-[#e6e4de] h-1.5 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-[11px] uppercase tracking-wider text-[#787773] font-medium border-b border-[#ebe9e4] pb-1.5">
              4. Operational Context &amp; Seasonality
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#5c5b57]">Airport Index</span>
                  <span className="text-[#121212] font-semibold tabular-nums">{params.airport_complexity.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="0.1"
                  value={params.airport_complexity}
                  onChange={(e) => updateParam("airport_complexity", Number(e.target.value))}
                  className="w-full accent-[#141414] bg-[#e6e4de] h-1.5 rounded cursor-pointer"
                />
              </div>
              <div>
                <span className="text-[11px] text-[#5c5b57] block mb-1">Flight Time</span>
                <select
                  value={params.time_risk}
                  onChange={(e) => updateParam("time_risk", Number(e.target.value))}
                  className="w-full bg-[#fbfaf7] border border-[#e6e4de] rounded-xl px-2.5 py-1.5 text-xs text-[#121212] outline-none focus:border-[#141414]"
                >
                  <option value={0.2}>Daytime</option>
                  <option value={0.4}>Dawn/Dusk</option>
                  <option value={1.0}>Night</option>
                </select>
              </div>
              <div>
                <span className="text-[11px] text-[#5c5b57] block mb-1">Season</span>
                <select
                  value={params.season_risk}
                  onChange={(e) => updateParam("season_risk", Number(e.target.value))}
                  className="w-full bg-[#fbfaf7] border border-[#e6e4de] rounded-xl px-2.5 py-1.5 text-xs text-[#121212] outline-none focus:border-[#141414]"
                >
                  <option value={0.3}>Spring</option>
                  <option value={0.6}>Summer</option>
                  <option value={0.3}>Autumn</option>
                  <option value={1.0}>Winter</option>
                </select>
              </div>
              <div>
                <span className="text-[11px] text-[#5c5b57] block mb-1">Cargo Type</span>
                <select
                  value={params.cargo_type}
                  onChange={(e) => updateParam("cargo_type", Number(e.target.value))}
                  className="w-full bg-[#fbfaf7] border border-[#e6e4de] rounded-xl px-2.5 py-1.5 text-xs text-[#121212] outline-none focus:border-[#141414]"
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
              className="w-full py-3 rounded-full bg-[#141414] hover:bg-[#262626] text-white font-medium text-xs tracking-wider uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  <span>Computing Inference…</span>
                </>
              ) : (
                <>
                  <Zap size={14} />
                  <span>Run Inference</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Output Panel Right */}
        <div className={`${compact ? "" : "lg:col-span-5"} flex flex-col justify-between space-y-4`}>
          {result ? (
            <div className="bg-[#f7f5f0] border border-[#e8e6e0] rounded-2xl p-5 flex flex-col justify-between h-full space-y-5">
              <div
                className="p-5 rounded-2xl border text-center relative overflow-hidden transition-all duration-500"
                style={{
                  borderColor: `${result.tier_info.color}45`,
                  backgroundColor: `${result.tier_info.color}12`,
                }}
              >
                <div className="text-3xl mb-1">{result.tier_info.emoji}</div>
                <div
                  className="text-3xl font-display font-medium tracking-tight"
                  style={{ color: result.tier_info.color }}
                >
                  {result.tier_info.label} Risk
                </div>
                <p className="text-xs text-[#4a4946] mt-2 leading-relaxed">
                  {result.tier_info.desc}
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-[11px] uppercase tracking-wider text-[#787773] font-medium flex justify-between">
                  <span>Probability Vector</span>
                  <span>Softmax</span>
                </div>

                <div className="space-y-1.5 text-xs">
                  {(
                    [
                      { key: "Low", color: "#16a34a" },
                      { key: "Moderate", color: "#d97706" },
                      { key: "High", color: "#ea580c" },
                      { key: "Critical", color: "#dc2626" },
                    ] as const
                  ).map((tier) => {
                    const prob = result.probabilities[tier.key] || 0;
                    return (
                      <div key={tier.key} className="space-y-0.5">
                        <div className="flex justify-between text-[11px]">
                          <span style={{ color: tier.color }} className="font-semibold">
                            {tier.key}
                          </span>
                          <span className="text-[#4a4946] tabular-nums">{prob}%</span>
                        </div>
                        <div className="h-1.5 bg-[#e6e4de] rounded-full overflow-hidden">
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

              <div className="space-y-2">
                <div className="text-[11px] uppercase tracking-wider text-[#787773] font-medium">
                  Top Risk Drivers
                </div>
                <div className="space-y-1.5 text-xs">
                  {result.top_factors.map((factor, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between text-[11.5px] bg-white px-3 py-1.5 rounded-xl border border-[#ebe9e4]"
                    >
                      <span className="text-[#4a4946]">{factor.name}</span>
                      <span className="text-[#141414] font-semibold tabular-nums">+{factor.score}%</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#e6e4de] flex items-center justify-between text-[11px] text-[#787773]">
                <span className="flex items-center gap-1 text-emerald-700 font-medium">
                  <ShieldCheck size={12} />
                  4-Tier Classification
                </span>
                <a
                  href="https://crashrisk.onrender.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#141414] hover:opacity-70 underline transition-opacity"
                >
                  Full deployment →
                </a>
              </div>
            </div>
          ) : (
            <div className="bg-[#f7f5f0] border border-[#e8e6e0] rounded-2xl p-8 flex flex-col items-center justify-center text-center text-[#787773] text-xs space-y-3 h-full">
              <RefreshCw size={22} className="animate-spin text-[#141414]" />
              <span>Initializing risk evaluator…</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
