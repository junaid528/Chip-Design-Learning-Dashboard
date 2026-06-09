import { useState } from "react";
import { useNavigate } from "react-router";
import {
  BookOpen,
  Clock,
  TrendingUp,
  Award,
  PlayCircle,
  CheckCircle2,
  ArrowRight,
  Zap,
  Target,
  Calendar,
  Layers,
  Sparkles,
  ShieldCheck,
  Code2,
  Sliders,
  Maximize2
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer
} from "recharts";

export default function Dashboard() {
  const navigate = useNavigate();

  // State controls for interactive elements
  const [isRecruiterMode, setIsRecruiterMode] = useState(true);
  const [selectedTechNode, setSelectedTechNode] = useState("TSMC 5nm");
  const [targetFreqMHz, setTargetFreqMHz] = useState(1200);
  const [isClockGatingEnabled, setIsClockGatingEnabled] = useState(true);
  const [activeFloorplanBlock, setActiveFloorplanBlock] = useState<string | null>("CPU Core");

  // Dynamic calculations for PPA analysis
  const basePowerPerMHz = selectedTechNode === "Intel 18A" ? 0.005 : selectedTechNode === "TSMC 5nm" ? 0.008 : selectedTechNode === "TSMC N28" ? 0.045 : 0.015;
  const areaMultiplier = selectedTechNode === "Intel 18A" ? 0.12 : selectedTechNode === "TSMC 5nm" ? 0.18 : selectedTechNode === "TSMC N28" ? 1.0 : 0.45;
  
  const dynamicPower = Math.round((targetFreqMHz * basePowerPerMHz * (isClockGatingEnabled ? 0.65 : 1.0)) * 10) / 10;
  const staticPower = Math.round((basePowerPerMHz * 45 * areaMultiplier) * 10) / 10;
  const totalAreaSqMm = Math.round((6.8 * areaMultiplier) * 100) / 100;
  const worstCaseSlackPs = Math.round((800 - (targetFreqMHz * 0.35)) * 10) / 10;

  // Milestone Heatmap dummy contribution grid (last 16 weeks of chip designs)
  const heatmapWeeks = 16;
  const heatmapDays = 7;
  const heatmapValues = [
    [4, 0, 1, 3, 2, 0, 0],
    [1, 2, 4, 3, 0, 1, 2],
    [0, 1, 0, 4, 2, 3, 1],
    [3, 3, 2, 1, 0, 0, 4],
    [2, 0, 1, 1, 3, 0, 0],
    [4, 4, 3, 2, 1, 3, 2],
    [1, 0, 0, 4, 3, 2, 0],
    [0, 2, 3, 4, 1, 0, 1],
    [3, 1, 2, 0, 4, 2, 2],
    [2, 3, 1, 3, 0, 1, 0],
    [1, 0, 4, 2, 3, 0, 1],
    [4, 3, 2, 1, 3, 2, 4],
    [0, 2, 0, 0, 1, 4, 3],
    [3, 4, 2, 3, 2, 0, 1],
    [2, 1, 4, 2, 0, 3, 0],
    [4, 3, 1, 0, 2, 4, 2]
  ];

  const currentCourses = [
    {
      id: 1,
      title: "Advanced RTL Design & Microarchitecture",
      progress: 85,
      nextLesson: "Dual-Port FIFO Asynchronous Synchronizer",
      duration: "25 mins Left",
    },
    {
      id: 2,
      title: "SystemVerilog OOP & UVM Testbenches",
      progress: 68,
      nextLesson: "UVM Scoreboard and Coverage Collection",
      duration: "40 mins Left",
    }
  ];

  return (
    <div className="p-6 space-y-6">
      
      {/* Recruiter Showcase Header / Normal Banner */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between p-6 bg-slate-900 border border-slate-800 rounded-xl gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 bg-indigo-500 rounded-full animate-bounce"></span>
            <span className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase">Interactive Design Center</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight">
            VLSI Core Station <span className="font-mono text-slate-400 text-lg">#CHIP-8274</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Engineered showcase and learning metrics for Senior RTL and Verification pathways.
          </p>
        </div>

        {/* Recruiter Demonstration Toggle */}
        <div className="flex items-center gap-3 bg-slate-950/80 p-3 rounded-lg border border-slate-800 self-stretch lg:self-auto justify-between">
          <div className="space-y-0.5">
            <span className="text-xs font-bold text-slate-200 block">Demonstration Console</span>
            <span className="text-[10px] text-emerald-400 block font-mono">Recruiter Highlighting Active</span>
          </div>
          <button
            onClick={() => setIsRecruiterMode(!isRecruiterMode)}
            className={`w-12 h-6 rounded-full p-0.5 transition-colors duration-200 relative ${
              isRecruiterMode ? "bg-indigo-600" : "bg-slate-700"
            }`}
          >
            <div
              className={`w-5 h-5 bg-white rounded-full transition-transform duration-200 shadow-md ${
                isRecruiterMode ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Recruiter Portfolio Highlights (Active if RecruiterMode is true) */}
      {isRecruiterMode && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-300">
          <Card className="lg:col-span-2 border-indigo-500/20 bg-gradient-to-br from-indigo-950/20 to-slate-900">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-mono tracking-wider text-indigo-300 uppercase flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> Recruiter Quick Pitch & Skills Gained
              </CardTitle>
              <CardDescription className="text-slate-400">
                Validated talent achievements based on real testbench submissions and synthesis metrics.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-3 bg-slate-950/60 border border-slate-800 rounded-md">
                  <span className="text-[10px] text-slate-500 block">ASIC TAPEOUT SHOWN</span>
                  <span className="text-sm font-bold text-white block mt-0.5 font-mono">RISC-V 32I Core</span>
                  <span className="text-[10px] text-emerald-400 font-mono mt-1 block">✔ Verified functional</span>
                </div>
                <div className="p-3 bg-slate-950/60 border border-slate-800 rounded-md">
                  <span className="text-[10px] text-slate-500 block">TESTBENCH FRAMEWORKS</span>
                  <span className="text-sm font-bold text-white block mt-0.5 font-mono">UVM 1.2 Suite</span>
                  <span className="text-[10px] text-indigo-400 font-mono mt-1 block">✔ assertions active</span>
                </div>
                <div className="p-3 bg-slate-950/60 border border-slate-800 rounded-md">
                  <span className="text-[10px] text-slate-500 block">PPA MINIMIZATION</span>
                  <span className="text-sm font-bold text-white block mt-0.5 font-mono">1.25GHz Target</span>
                  <span className="text-[10px] text-amber-500 font-mono mt-1 block">✔ 18mW low-power mode</span>
                </div>
                <div className="p-3 bg-slate-950/60 border border-slate-800 rounded-md">
                  <span className="text-[10px] text-slate-500 block">CLOCK TREE RECOVERY</span>
                  <span className="text-sm font-bold text-white block mt-0.5 font-mono">CDC Handshake</span>
                  <span className="text-[10px] text-cyan-400 font-mono mt-1 block">✔ Dual FIFO Sync</span>
                </div>
              </div>

              <div className="p-4 bg-slate-950/80 rounded-lg border border-indigo-500/10 space-y-2">
                <span className="text-xs font-semibold text-slate-300 block">Recruiter Evaluation Task List:</span>
                <div className="grid md:grid-cols-2 gap-2 text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    <span>ALU Functional Coverage: <strong>92.0% achieved</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Static Timing analysis setup timing: <strong>All Paths Met</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Synthesized Gate Count: <strong>~120k logic gates</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    <span>RISC-V multi-core chiplet layout simulated</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-indigo-500/20 bg-slate-900">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-mono tracking-wider text-indigo-300 uppercase flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" /> Certification Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-md flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-white block">Digital Design Fellow</span>
                  <span className="text-[10px] text-slate-400 mt-1 block">Sponsor: Synopsis Academic Hub</span>
                </div>
                <Badge className="bg-amber-500 text-slate-950 text-[10px] font-bold">★ Certified</Badge>
              </div>

              <div className="p-4 bg-slate-950 border border-slate-800 rounded-md flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-white block">SystemVerilog Architect</span>
                  <span className="text-[10px] text-slate-400 mt-1 block">15 Core Lab modules completed</span>
                </div>
                <Badge className="bg-indigo-600 text-white text-[10px] font-bold">✔ Earned</Badge>
              </div>

              <div className="text-center">
                <Button size="sm" variant="ghost" className="text-xs text-indigo-400 hover:text-white" onClick={() => navigate("/app/profile")}>
                  Load Professional Credentials (12 Badges) →
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Main Semiconductor Engineering Matrix */}
      <h2 className="text-lg font-bold text-white tracking-tight border-b border-slate-850 pb-2">
        🛠 Enterprise EDA Layout Room
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: PPA Synthesizer and Interactive Floorplan Layout */}
        <div className="lg:col-span-8 space-y-6">
          <Card className="border-slate-800 bg-slate-900">
            <CardHeader className="pb-2 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-sm font-mono text-white tracking-tight uppercase flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-indigo-400" /> Interactive Silicon PPA Estimator
                </CardTitle>
                <CardDescription className="text-xs">
                  Adjust design constraints to model synthesis tradeoffs in real-time.
                </CardDescription>
              </div>
              <Badge className="bg-indigo-950 border border-indigo-700/50 text-indigo-400 text-xs font-mono">
                {selectedTechNode}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Controls */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-950/60 p-4 rounded-lg border border-slate-850">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-400 block font-mono">[1] Process Technology Node</span>
                  <div className="flex flex-col gap-1.5">
                    {["TSMC N28", "TSMC 5nm", "Intel 18A"].map((node) => (
                      <button
                        key={node}
                        onClick={() => setSelectedTechNode(node)}
                        className={`text-left text-xs py-1.5 px-2.5 rounded font-mono transition-colors ${
                          selectedTechNode === node
                            ? "bg-indigo-600 text-white font-bold"
                            : "bg-slate-900 hover:bg-slate-850 text-slate-400"
                        }`}
                      >
                        {node}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-400 block font-mono">[2] Clock Frequency</span>
                  <div className="space-y-4">
                    <input
                      type="range"
                      min="500"
                      max="2400"
                      value={targetFreqMHz}
                      onChange={(e) => setTargetFreqMHz(Number(e.target.value))}
                      className="w-full accent-indigo-500 cursor-pointer"
                    />
                    <div className="flex justify-between text-xs font-mono text-slate-300">
                      <span>500 MHz</span>
                      <span className="text-indigo-400 font-bold">{targetFreqMHz} MHz</span>
                      <span>2.4 GHz</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-400 block font-mono">[3] Power Optimizations</span>
                    <span className="text-[10px] text-slate-500 mt-1 block">Toggle clock gating on unused pipelines.</span>
                  </div>
                  <button
                    onClick={() => setIsClockGatingEnabled(!isClockGatingEnabled)}
                    className={`w-full py-2 px-3 rounded font-mono text-xs font-bold border transition ${
                      isClockGatingEnabled
                        ? "bg-emerald-950/40 text-emerald-400 border-emerald-500/30"
                        : "bg-rose-950/40 text-rose-400 border-rose-500/30"
                    }`}
                  >
                    {isClockGatingEnabled ? "✔ Clock Gating ON" : "❌ No Clock Gating"}
                  </button>
                </div>
              </div>

              {/* Outputs PPA Meter */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-800/80">
                  <span className="text-[10px] text-slate-500 uppercase font-mono block">Dynamic Power</span>
                  <span className="text-xl font-extrabold text-indigo-400 font-mono mt-1 block">{dynamicPower} mW</span>
                </div>
                <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-800/80">
                  <span className="text-[10px] text-slate-500 uppercase font-mono block">Static Leakage</span>
                  <span className="text-xl font-extrabold text-blue-400 font-mono mt-1 block">{staticPower} mW</span>
                </div>
                <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-800/80">
                  <span className="text-[10px] text-slate-500 uppercase font-mono block">Silicon Area</span>
                  <span className="text-xl font-extrabold text-emerald-400 font-mono mt-1 block">{totalAreaSqMm} mm²</span>
                </div>
                <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-800/80">
                  <span className="text-[10px] text-slate-500 uppercase font-mono block">Timing Slack</span>
                  <span className={`text-xl font-extrabold font-mono mt-1 block ${
                    worstCaseSlackPs < 0 ? "text-rose-500" : worstCaseSlackPs < 150 ? "text-amber-500" : "text-emerald-400"
                  }`}>
                    {worstCaseSlackPs > 0 ? `+${worstCaseSlackPs}` : worstCaseSlackPs} ps
                  </span>
                </div>
              </div>

              {/* Silicon Floorplan View */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 font-mono flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-indigo-400" /> Interactive Silicon Floorplan (2D Netlist View)
                  </span>
                  <span className="text-xs text-slate-500">Click a block to view details</span>
                </div>

                <div className="bg-slate-950 rounded-lg p-3 border border-slate-800 flex flex-col md:flex-row gap-4 items-center">
                  <div className="w-full md:w-2/3 h-64 bg-slate-900 border border-slate-800 rounded-md relative overflow-hidden flex items-center justify-center p-4">
                    {/* SVG floorplan layout */}
                    <svg viewBox="0 0 400 240" className="w-full h-full text-xs font-mono font-bold select-none">
                      {/* Silicon base package outline */}
                      <rect x="10" y="10" width="380" height="220" rx="6" fill="#0c111d" stroke="#1d2939" strokeWidth="2" />
                      
                      {/* Grid background lines */}
                      <defs>
                        <pattern id="silicon-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1d2939" strokeWidth="0.5" />
                        </pattern>
                      </defs>
                      <rect x="10" y="10" width="380" height="220" rx="6" fill="url(#silicon-grid)" opacity="0.3" />

                      {/* I/O Pads Frame */}
                      <rect x="15" y="15" width="370" height="210" fill="none" stroke="#10b881" strokeWidth="1.5" strokeDasharray="4,4" opacity="0.8" />
                      <text x="25" y="30" fill="#10b881" className="text-[8px] font-mono opacity-60">I/O PAD BOUNDS</text>

                      {/* L2 SRAM Cache Block */}
                      <g 
                        className="cursor-pointer group" 
                        onClick={() => setActiveFloorplanBlock("L2 SRAM Cache")}
                      >
                        <rect 
                          x="25" 
                          y="40" 
                          width="120" 
                          height="110" 
                          rx="4" 
                          fill={activeFloorplanBlock === "L2 SRAM Cache" ? "#4f46e5" : "#1e1b4b"} 
                          stroke={activeFloorplanBlock === "L2 SRAM Cache" ? "#818cf8" : "#3730a3"} 
                          strokeWidth="1.5" 
                          className="transition-colors duration-200"
                        />
                        <text x="35" y="90" fill="#e0e7ff" className="text-[10px]">L2 Cache SRAM</text>
                        <text x="35" y="105" fill="#a5b4fc" className="text-[8px]">Area: 2.1mm²</text>
                      </g>

                      {/* CPU Core / ALU and Pipeline Control Block */}
                      <g 
                        className="cursor-pointer group" 
                        onClick={() => setActiveFloorplanBlock("CPU Core")}
                      >
                        <rect 
                          x="155" 
                          y="40" 
                          width="220" 
                          height="110" 
                          rx="4" 
                          fill={activeFloorplanBlock === "CPU Core" ? "#4f46e5" : "#0f172a"} 
                          stroke={activeFloorplanBlock === "CPU Core" ? "#818cf8" : "#334155"} 
                          strokeWidth="1.5" 
                          className="transition-colors duration-200"
                        />
                        <text x="165" y="90" fill="#f8fafc" className="text-[11px]">Core & Pipelined ALU</text>
                        <text x="165" y="105" fill="#94a3b8" className="text-[8px]">Tech Node: {selectedTechNode}</text>
                      </g>

                      {/* Power Management Controller */}
                      <g 
                        className="cursor-pointer group" 
                        onClick={() => setActiveFloorplanBlock("PLL & Power Grid")}
                      >
                        <rect 
                          x="25" 
                          y="160" 
                          width="170" 
                          height="60" 
                          rx="4" 
                          fill={activeFloorplanBlock === "PLL & Power Grid" ? "#4f46e5" : "#064e3b"} 
                          stroke={activeFloorplanBlock === "PLL & Power Grid" ? "#818cf8" : "#065f46"} 
                          strokeWidth="1.5" 
                          className="transition-colors duration-200"
                        />
                        <text x="35" y="195" fill="#d1fae5" className="text-[9px]">PLL & Low Power CDC Grid</text>
                      </g>

                      {/* High Speed Clock Domain & Bus Interface controller */}
                      <g 
                        className="cursor-pointer group" 
                        onClick={() => setActiveFloorplanBlock("Clock / Bus Interface")}
                      >
                        <rect 
                          x="205" 
                          y="160" 
                          width="170" 
                          height="60" 
                          rx="4" 
                          fill={activeFloorplanBlock === "Clock / Bus Interface" ? "#4f46e5" : "#311c1c"} 
                          stroke={activeFloorplanBlock === "Clock / Bus Interface" ? "#818cf8" : "#9a3412"} 
                          strokeWidth="1.5" 
                          className="transition-colors duration-200"
                        />
                        <text x="215" y="195" fill="#ffedd5" className="text-[9px]">Interconnect & Bus Interface</text>
                      </g>
                    </svg>
                  </div>

                  {/* Floorplan details box */}
                  <div className="w-full md:w-1/3 bg-slate-950 p-4 rounded border border-slate-800 space-y-3 self-stretch flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-100 font-mono">
                          {activeFloorplanBlock || "Select a Block"}
                        </h4>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                        {activeFloorplanBlock === "CPU Core" && "Contains the custom pipelined ALU, Instruction Decoder, Register Files, and operand bypass paths. Adjusting Clock Freq directly impacts energy dissipation in this region."}
                        {activeFloorplanBlock === "L2 SRAM Cache" && "Denser static RAM matrix designed to speed up instruction buffers. Operates at near zero dynamic timing degradation but occupies major physical core footprint."}
                        {activeFloorplanBlock === "PLL & Power Grid" && "Handles Phase-Locked Loop frequencies, clock-gating registers, and provides power rails for low-leakage state retention."}
                        {activeFloorplanBlock === "Clock / Bus Interface" && "Ensures safe CDC (Clock Domain Crossing) between the 1.25GHz core domain and outer peripheral buses like APB/AHB/AXI."}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-850">
                      <div className="flex justify-between text-[10px] font-mono text-slate-500 mb-1">
                        <span>Regional Heat Leakage:</span>
                        <span className="text-white font-bold">{isClockGatingEnabled ? "Optimized" : "Max Limit"}</span>
                      </div>
                      <Progress value={isClockGatingEnabled ? 35 : 75} className="h-1.5 bg-slate-900" />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Continue Learning Course Tracker */}
          <Card className="border-slate-800 bg-slate-900">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-mono tracking-wider text-slate-300 uppercase flex items-center gap-2">
                <PlayCircle className="w-4 h-4 text-indigo-400" /> Continue VLSI Laboratory Modules
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {currentCourses.map((course) => (
                <div
                  key={course.id}
                  className="p-4 rounded-lg bg-slate-950 border border-slate-850 hover:border-slate-700 transition duration-200 cursor-pointer"
                  onClick={() => navigate(`/app/learn/${course.id}`)}
                >
                  <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-600/10 rounded-lg flex items-center justify-center border border-indigo-500/20">
                        <Code2 className="w-5 h-5 text-indigo-400" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white mb-0.5">{course.title}</h4>
                        <span className="text-xs text-slate-400 font-mono">Next up: {course.nextLesson}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <span className="text-xs text-slate-500">{course.duration}</span>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="w-24 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-500" style={{ width: `${course.progress}%` }}></div>
                          </div>
                          <span className="text-xs font-mono text-slate-300">{course.progress}%</span>
                        </div>
                      </div>
                      <Button size="sm" className="bg-indigo-600 hover:bg-indigo-500 text-xs">
                        Open Lab
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Side: Heatmap, Calendar, Recent Activity */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Milestone Heatmap Contribution Grid */}
          <Card className="border-slate-800 bg-slate-900">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-mono tracking-wider text-slate-300 uppercase flex items-center justify-between">
                <span>RTL Core Submission Heatmap</span>
                <Badge className="bg-emerald-950 text-emerald-400 text-[10px] border border-emerald-500/20">Active Labs</Badge>
              </CardTitle>
              <CardDescription className="text-xs">
                Shows frequency of gate and testbench compilations.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-slate-950 p-4 rounded-lg border border-slate-850">
                <div className="flex gap-1.5 justify-center overflow-x-auto">
                  {heatmapValues.map((week, wkIdx) => (
                    <div key={wkIdx} className="flex flex-col gap-1.5">
                      {week.map((dayVal, dyIdx) => {
                        const bgClass =
                          dayVal === 4
                            ? "bg-indigo-500"
                            : dayVal === 3
                            ? "bg-indigo-600/80"
                            : dayVal === 2
                            ? "bg-indigo-700/50"
                            : dayVal === 1
                            ? "bg-indigo-950"
                            : "bg-slate-900";
                        return (
                          <div
                            key={dyIdx}
                            className={`w-3.5 h-3.5 rounded-sm transition-transform hover:scale-110 cursor-pointer ${bgClass}`}
                            title={`Level ${dayVal} Chip Submissions`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-3 text-[10px] text-slate-500 font-mono">
                  <span>Less Active</span>
                  <div className="flex gap-1">
                    <div className="w-2.5 h-2.5 bg-slate-900 rounded-sm" />
                    <div className="w-2.5 h-2.5 bg-indigo-950 rounded-sm" />
                    <div className="w-2.5 h-2.5 bg-indigo-700/50 rounded-sm" />
                    <div className="w-2.5 h-2.5 bg-indigo-600/80 rounded-sm" />
                    <div className="w-2.5 h-2.5 bg-indigo-500 rounded-sm" />
                  </div>
                  <span>High Activity</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming EDA Milestones */}
          <Card className="border-slate-800 bg-slate-900">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-mono tracking-wider text-slate-300 uppercase flex items-center gap-2">
                <Calendar className="w-4 h-4 text-indigo-400" /> Tapeout Project Dates
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { title: "ALU RTL Code freeze", date: "June 14, 2026", type: "RTL Signoff" },
                { title: "UVM Constraints Coverage review", date: "June 22, 2026", type: "Verification" },
                { title: "ASIC Place & Route Delivery", date: "June 29, 2026", type: "P&R Stage" }
              ].map((m, idx) => (
                <div key={idx} className="p-3 bg-slate-950 rounded-lg border border-slate-850 flex items-center justify-between">
                  <div>
                    <h5 className="text-xs font-bold text-white">{m.title}</h5>
                    <span className="text-[10px] text-slate-400 mt-0.5 block">{m.date}</span>
                  </div>
                  <Badge variant="outline" className="border-slate-800 text-[9px] font-mono text-slate-300">
                    {m.type}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Interactive Simulation Summary Widget */}
          <Card className="border-slate-800 bg-slate-900">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-mono tracking-wider text-slate-300 uppercase flex items-center justify-between">
                <span>Recent EDA System Logs</span>
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="bg-slate-950 p-3 rounded font-mono text-[10px] space-y-1.5 border border-slate-850">
                <p className="text-slate-400"><span className="text-[#38bdf8]">[0ns]</span> SystemVerilog Simulator Active</p>
                <p className="text-indigo-400"><span className="text-[#38bdf8]">[150ns]</span> Assertion: clk_period met</p>
                <p className="text-emerald-400"><span className="text-[#38bdf8]">✔ [500ns]</span> Functional tests: 242/242 passed</p>
                <p className="text-amber-400"><span className="text-[#38bdf8]">[500ns]</span> FSM state coverage hit: 95.8%</p>
              </div>
              <Button 
                onClick={() => navigate("/app/simulation")} 
                size="sm" 
                variant="ghost" 
                className="w-full text-xs text-indigo-400 hover:text-white mt-1 border border-slate-800"
              >
                Go Waveform Simulator →
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
