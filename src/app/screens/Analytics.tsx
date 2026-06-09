import { useState } from "react";
import {
  TrendingUp,
  BookOpen,
  Award,
  Clock,
  Target,
  Zap,
  BarChart3,
  Calendar,
  Layers,
  Sparkles,
  Sliders,
  Cpu,
  ShieldCheck,
  Flame
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Badge } from "../components/ui/badge";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from "recharts";

// Historical design metrics datasets
const basePpaTrend = [
  { run: "Synthesis_v1", frequencyMHz: 800, dynamicPowerMW: 12.5, areaSqMm: 2.4, slackPs: 350 },
  { run: "Synthesis_v2_Gated", frequencyMHz: 1000, dynamicPowerMW: 14.8, areaSqMm: 2.1, slackPs: 220 },
  { run: "Synthesis_v3_MultiVt", frequencyMHz: 1250, dynamicPowerMW: 15.3, areaSqMm: 1.9, slackPs: 140 },
  { run: "Synthesis_v4_Optimized", frequencyMHz: 1500, dynamicPowerMW: 18.2, areaSqMm: 1.8, slackPs: 85 },
];

const skillRadar = [
  { skill: "RTL Design & Verilog", level: 92, avg: 72 },
  { skill: "UVM Verification", level: 85, avg: 65 },
  { skill: "Timing closure & SDC", level: 78, avg: 52 },
  { skill: "Logic Synthesis", level: 82, avg: 60 },
  { skill: "Physical Design (Floorplan)", level: 68, avg: 50 },
  { skill: "Low Power Clock Gating", level: 88, avg: 58 },
];

const weeklyEfficiency = [
  { week: "Week 1", rtlEfficiency: 68, verificationReadiness: 52, complexityScore: 40 },
  { week: "Week 2", rtlEfficiency: 75, verificationReadiness: 60, complexityScore: 45 },
  { week: "Week 3", rtlEfficiency: 82, verificationReadiness: 68, complexityScore: 50 },
  { week: "Week 4", rtlEfficiency: 88, verificationReadiness: 76, complexityScore: 55 },
  { week: "Week 5", rtlEfficiency: 92, verificationReadiness: 85, complexityScore: 60 },
];

export default function Analytics() {
  const [selectedTargetProfile, setSelectedTargetProfile] = useState("High Performance Core");

  // Relative dynamic estimates based on design target profiles
  const activeStats = {
    "High Performance Core": { area: "2.8 mm²", gateCount: "620k gates", targetClocks: "1.6 GHz", leakage: "4.5 mW", thermalRisk: "High" },
    "Low Power IoT Controller": { area: "0.4 mm²", gateCount: "95k gates", targetClocks: "150 MHz", leakage: "0.1 mW", thermalRisk: "Negligible" },
    "Standard FPGA Block": { area: "1.2 mm²", gateCount: "250k gates", targetClocks: "400 MHz", leakage: "1.2 mW", thermalRisk: "Low" }
  }[selectedTargetProfile as "High Performance Core" | "Low Power IoT Controller" | "Standard FPGA Block"];

  return (
    <div className="p-6 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-850 pb-5">
        <div>
          <div className="flex items-center gap-1.5 mb-1">
            <BarChart3 className="w-4 h-4 text-indigo-400" />
            <span className="text-[11px] font-mono tracking-wider text-slate-400 uppercase">Interactive Synthesis Profiling</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Semiconductor PPA & Productivity Analytics</h1>
          <p className="text-slate-400 text-sm">
            Review Power, Performance, Area (PPA) scaling curves, UVM testing status, and RTL compilation telemetry.
          </p>
        </div>
      </div>

      {/* Advanced ASIC Productivity Indices */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 animate-in fade-in duration-300">
        {[
          { label: "Learning Efficiency Score", value: "94.2 Status", desc: "Top 5% of design cohort", color: "text-indigo-400" },
          { label: "RTL Coding Productivity", value: "1.2k LOC/day", desc: "Clean compilations metric", color: "text-emerald-400" },
          { label: "Verification Readiness Index", value: "87.5% Coverage", desc: "Goal target check met", color: "text-sky-400" },
          { label: "Active Gate Complexity", value: "620k Logic Gates", desc: "Multi-pipeline design nodes", color: "text-amber-500" }
        ].map((met, idx) => (
          <Card key={idx} className="border-slate-850 bg-slate-900/40">
            <CardContent className="p-4">
              <span className="text-[10px] uppercase font-mono text-slate-500 block">{met.label}</span>
              <span className={`text-base font-bold mt-1 block ${met.color}`}>{met.value}</span>
              <span className="text-[10px] text-slate-400 block mt-1">{met.desc}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main interactive targets selector card */}
      <Card className="border-slate-800 bg-slate-900">
        <CardHeader className="pb-3 border-b border-slate-850">
          <CardTitle className="text-sm font-mono uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
            <Sliders className="w-4 h-4 text-indigo-400" /> Technology Target Profiling Synthesizer
          </CardTitle>
          <CardDescription className="text-xs">
            Model physical logic area distributions based on different target cell profiles.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            {/* Control buttons */}
            <div className="flex flex-col md:flex-row gap-2">
              {["High Performance Core", "Low Power IoT Controller", "Standard FPGA Block"].map((profileName) => (
                <button
                  key={profileName}
                  onClick={() => setSelectedTargetProfile(profileName)}
                  className={`text-left text-xs py-2 px-3.5 rounded font-mono font-bold transition-all ${
                    selectedTargetProfile === profileName
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-950 border border-slate-850 hover:border-slate-700 text-slate-400"
                  }`}
                >
                  {profileName}
                </button>
              ))}
            </div>

            <Badge className="bg-indigo-950 border border-indigo-800/45 text-indigo-400 font-mono text-xs py-1 px-2.5">
              Target Profile Active: {selectedTargetProfile}
            </Badge>
          </div>

          {/* Rendered stats depending on choice */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 bg-slate-950 p-4 rounded-lg border border-slate-850 text-center">
            <div>
              <span className="text-[10px] uppercase font-mono text-slate-500 block">Relative Silicon Area</span>
              <span className="text-sm font-bold text-white block mt-1 font-mono">{activeStats.area}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono text-slate-500 block">Synthesized Cell Count</span>
              <span className="text-sm font-bold text-indigo-400 block mt-1 font-mono">{activeStats.gateCount}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono text-slate-500 block">Target Frequency</span>
              <span className="text-sm font-bold text-emerald-400 block mt-1 font-mono">{activeStats.targetClocks}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono text-slate-500 block">Leakage Dissipation</span>
              <span className="text-sm font-bold text-[#38bdf8] block mt-1 font-mono">{activeStats.leakage}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono text-slate-500 block">Thermal Encl. Risk</span>
              <span className={`text-sm font-bold block mt-1 font-mono ${
                activeStats.thermalRisk === "High" ? "text-rose-500 font-extrabold animate-pulse" : "text-slate-300"
              }`}>{activeStats.thermalRisk}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="ppa" className="space-y-6">
        <TabsList className="bg-slate-900 border border-slate-800 p-1">
          <TabsTrigger value="ppa" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white text-xs font-mono">
            🥋 PPA tradeoffs & slack curves
          </TabsTrigger>
          <TabsTrigger value="skills" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white text-xs font-mono">
            🎯 semiconductor skills spider index
          </TabsTrigger>
          <TabsTrigger value="efficiency" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white text-xs font-mono">
            ⏱ productivity & complexity tracking
          </TabsTrigger>
        </TabsList>

        {/* PPA Tradeoffs dynamic graphs */}
        <TabsContent value="ppa" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            <Card className="lg:col-span-8 border-slate-800 bg-slate-900">
              <CardHeader>
                <CardTitle className="text-sm font-mono uppercase text-slate-300">ASIC Core Synthesis Runs Telemetry</CardTitle>
                <CardDescription className="text-xs">Shows progressive Area shrink vs frequency scale across synthesis targets.</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={basePpaTrend}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                    <XAxis dataKey="run" />
                    <YAxis yAxisId="left" label={{ value: "Frequency (MHz)", angle: -90, position: "insideLeft" }} />
                    <YAxis yAxisId="right" orientation="right" label={{ value: "Silicon Area (mm²)", angle: 90, position: "insideRight" }} />
                    <Tooltip />
                    <Legend />
                    <Area yAxisId="left" type="monotone" dataKey="frequencyMHz" stroke="#6366f1" fill="#6366f1" fillOpacity={0.6} name="Clock Freq" />
                    <Area yAxisId="right" type="monotone" dataKey="areaSqMm" stroke="#34d399" fill="#34d399" fillOpacity={0.4} name="Silicon Area" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="lg:col-span-4 border-slate-800 bg-slate-900 flex flex-col justify-between">
              <CardHeader className="pb-3 border-b border-slate-850">
                <CardTitle className="text-sm font-mono uppercase text-slate-300">STA timing slack report</CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-4 flex-1 flex flex-col justify-between">
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 space-y-3 font-mono text-[11px] text-slate-300">
                  <div className="flex justify-between border-b border-slate-900 pb-1.5">
                    <span>Target Period:</span>
                    <span>800 ps</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-900 pb-1.5">
                    <span>Critical Path Slack:</span>
                    <strong className="text-emerald-400 font-bold">+85 ps</strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-900 pb-1.5">
                    <span>Holding Violation:</span>
                    <strong className="text-emerald-400 font-bold">0 ps (Met)</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>PrimeTime Status:</span>
                    <strong className="text-emerald-400 font-bold">TIMING CLOSED</strong>
                  </div>
                </div>

                <div className="bg-indigo-950/20 p-4 rounded-lg border border-indigo-500/15 space-y-2 text-xs">
                  <span className="font-bold text-white block">Synthesis Optimizer Tip:</span>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    VT mixing (integrating High-Vt for non-critical paths) successfully reduced leakage dynamic levels by <strong>35%</strong> while fully preserving 1.25GHz core frequencies.
                  </p>
                </div>
              </CardContent>
            </Card>

          </div>
        </TabsContent>

        {/* Skill Spider chart content */}
        <TabsContent value="skills" className="space-y-4">
          <Card className="border-slate-800 bg-slate-900">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-mono uppercase text-slate-300">Semiconductor Engineering Skill Index</CardTitle>
              <CardDescription className="text-xs">
                Review your validated domain masteries compared with senior VLSI cohort averages.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <div className="w-full max-w-lg h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillRadar}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="skill" stroke="#94a3b8" tick={{ fontSize: 9 }} />
                    <PolarRadiusAxis stroke="#334155" />
                    <Radar name="Validated Level" dataKey="level" stroke="#6366f1" fill="#6366f1" fillOpacity={0.6} />
                    <Radar name="VLSI Cohort Avg" dataKey="avg" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.0} />
                    <Legend />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Productivity Efficiency charts */}
        <TabsContent value="efficiency" className="space-y-4">
          <Card className="border-slate-800 bg-slate-900">
            <CardHeader>
              <CardTitle className="text-sm font-mono uppercase text-slate-300 font-bold">RTL efficiency and verification readiness metrics</CardTitle>
              <CardDescription className="text-xs">
                Progressive productivity scores over the previous 5 weeks of chip designs.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={320}>
                <LineChart data={weeklyEfficiency}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                  <XAxis dataKey="week" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="rtlEfficiency" name="RTL Coding Speed %" stroke="#6366f1" strokeWidth={2.5} />
                  <Line type="monotone" dataKey="verificationReadiness" name="Verification Coverage %" stroke="#10b981" strokeWidth={2.5} />
                  <Line type="monotone" dataKey="complexityScore" name="Core Complexity Index" stroke="#f59e0b" strokeWidth={2.5} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
