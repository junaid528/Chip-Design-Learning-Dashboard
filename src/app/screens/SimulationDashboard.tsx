import { useState } from "react";
import {
  Activity,
  Play,
  Pause,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Sliders,
  Sparkles,
  Search,
  ChevronDown,
  ChevronRight,
  FolderOpen,
  Terminal,
  Clock,
  Zap,
  Flame,
  ShieldAlert,
  Download
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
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
  ResponsiveContainer,
  Legend
} from "recharts";

export default function SimulationDashboard() {
  const [isRunning, setIsRunning] = useState(false);
  const [zoomFactor, setZoomFactor] = useState(2); // 1x to 4x zoom
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCursorTime, setActiveCursorTime] = useState<number | null>(40);
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({
    clocks: false,
    data_bus: false,
    assertions: false,
  });

  // Simulator Glitch/State Injectors
  const [injectClkJitter, setInjectClkJitter] = useState(false);
  const [forceOverflow, setForceOverflow] = useState(false);
  const [stallBus, setStallBus] = useState(false);

  // Toggle folders
  const toggleGroup = (group: string) => {
    setCollapsedGroups(prev => ({ ...prev, [group]: !prev[group] }));
  };

  // Waveform vector dataset
  const generateWaveformData = () => {
    const base = [
      { time: 0, clk: 0, clk_fast: 0, rst_n: 0, data_in: 0, data_out: 0, valid: 0, state: "IDLE" },
      { time: 10, clk: 1, clk_fast: 1, rst_n: 1, data_in: 5, data_out: 0, valid: 0, state: "SETUP" },
      { time: 20, clk: 0, clk_fast: 0, rst_n: 1, data_in: 12, data_out: 0, valid: 1, state: "WRITE" },
      { time: 30, clk: 1, clk_fast: 1, rst_n: 1, data_in: 12, data_out: 5, valid: 1, state: "WRITE" },
      { time: 40, clk: 0, clk_fast: 0, rst_n: 1, data_in: 25, data_out: 12, valid: 1, state: "PROCESS" },
      { time: 50, clk: 1, clk_fast: 1, rst_n: 1, data_in: 25, data_out: 12, valid: 1, state: "PROCESS" },
      { time: 60, clk: 0, clk_fast: 0, rst_n: 1, data_in: 8, data_out: 25, valid: 0, state: "WAIT" },
      { time: 70, clk: 1, clk_fast: 1, rst_n: 1, data_in: 8, data_out: 25, valid: 0, state: "WAIT" },
      { time: 80, clk: 0, clk_fast: 0, rst_n: 1, data_in: 30, data_out: 8, valid: 1, state: "WRITE" },
      { time: 90, clk: 1, clk_fast: 1, rst_n: 1, data_in: 30, data_out: 8, valid: 1, state: "WRITE" },
      { time: 100, clk: 0, clk_fast: 0, rst_n: 1, data_in: 0, data_out: 30, valid: 0, state: "IDLE" },
    ];

    return base.map(item => {
      // Modify vectors depending on user-injected glitches!
      let clkVal = item.clk;
      if (injectClkJitter && item.time % 20 === 0) {
        clkVal = Math.random() > 0.5 ? 1 : 0; // Jitter simulation
      }

      let dataInVal = item.data_in;
      if (forceOverflow) {
        dataInVal = 255; // Force overflow state
      }

      let stateVal = item.state;
      if (stallBus && item.time >= 40) {
        stateVal = "STALLED";
      }

      return {
        ...item,
        clk: clkVal,
        data_in: dataInVal,
        state: stateVal,
      };
    });
  };

  const currentWaveData = generateWaveformData();

  // Filter signals based on search query
  const rawSignalsList = [
    { name: "tb.clk_fast", type: "Clock Wire", group: "clocks", color: "stroke-emerald-400" },
    { name: "tb.clk_slow", type: "Clock Wire", group: "clocks", color: "stroke-teal-400" },
    { name: "dut.rst_n", type: "Reset Pin", group: "clocks", color: "stroke-rose-400" },
    { name: "dut.data_in [7:0]", type: "8-bit Input Bus", group: "data_bus", color: "stroke-indigo-400" },
    { name: "dut.data_out [7:0]", type: "8-bit Output Bus", group: "data_bus", color: "stroke-indigo-300" },
    { name: "dut.valid", type: "Control Flag", group: "data_bus", color: "stroke-purple-400" },
    { name: "UVM_assert_clk_period", type: "Assertion Pin", group: "assertions", color: "stroke-amber-400" },
    { name: "UVM_assert_no_overflow", type: "Assertion Pin", group: "assertions", color: "stroke-amber-400" },
  ];

  const filteredSignals = rawSignalsList.filter(sig =>
    sig.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Recharts Power Data
  const powerData = [
    { time: "0ns", Dynamic: 12.5, Static: 3.2, Total: 15.7 },
    { time: "50ns", Dynamic: injectClkJitter ? 19.8 : 15.3, Static: 3.2, Total: injectClkJitter ? 23.0 : 18.5 },
    { time: "100ns", Dynamic: forceOverflow ? 28.5 : 18.7, Static: 3.2, Total: forceOverflow ? 31.7 : 21.9 },
    { time: "150ns", Dynamic: stallBus ? 6.2 : 14.2, Static: 3.2, Total: stallBus ? 9.4 : 17.4 },
    { time: "200ns", Dynamic: 16.8, Static: 3.2, Total: 20.0 },
    { time: "250ns", Dynamic: 13.5, Static: 3.2, Total: 16.7 },
  ];

  // Static Timing Slack Matrix
  const timingPaths = [
    { path: "clocks.clk_fast -> reg_core_alu_b", setup: "245ps", hold: "32ps", slack: injectClkJitter ? "-45ps" : "+125ps", status: injectClkJitter ? "crit" : "pass" },
    { path: "reg_core_alu_b -> ram_cache_din", setup: "420ps", hold: "55ps", slack: "+180ps", status: "pass" },
    { path: "data_bus.data_in -> reg_core_alu_b", setup: "185ps", hold: "22ps", slack: forceOverflow ? "-12ps" : "+92ps", status: forceOverflow ? "warn" : "pass" },
    { path: "pll_power.gated_clk -> reg_peri_uart", setup: "310ps", hold: "15ps", slack: "+220ps", status: "pass" },
  ];

  return (
    <div className="p-6 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-850 pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[11px] font-mono tracking-widest text-[#38bdf8] uppercase">Synopsys VCS-Compat Engine</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">VCS Interactive Waveform Simulator</h1>
          <p className="text-slate-400 text-sm">
            Active Module: <span className="font-mono text-indigo-400 font-bold">ALU_32_BIT_CORE (Synthesized)</span>
          </p>
        </div>

        {/* Global Toolbar */}
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="border-slate-800 bg-slate-900 text-xs text-slate-300 hover:bg-slate-850 gap-1">
            <Download className="w-3.5 h-3.5" />
            VCD Wave Export
          </Button>
          <Button size="sm" className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs gap-1">
            <Activity className="w-3.5 h-3.5" />
            Force Global Compile
          </Button>
        </div>
      </div>

      {/* Control Cockpit Dashboard Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Selected Wave Zoom", value: `${zoomFactor}x Timing Scale`, detail: "Change using scale buttons below", color: "text-indigo-400" },
          { label: "Simulated Clock Domains", value: "2 Domains", detail: "Fast (1.25GHz) / Slow (312MHz)", color: "text-emerald-400" },
          { label: "Active VCS Assertions", value: injectClkJitter || forceOverflow ? "1 Tripped Flag" : "0 Violations", detail: "Real-time RTL check block", color: injectClkJitter || forceOverflow ? "text-rose-500 font-bold" : "text-amber-400" },
          { label: "Synthesized Thermal Jitter", value: injectClkJitter ? "Critical Jitter INJECTED" : "Safe Jitter (0.01ps)", detail: "Simulate worst-case environments", color: injectClkJitter ? "text-rose-500" : "text-sky-400" }
        ].map((met, idx) => (
          <Card key={idx} className="border-slate-800 bg-slate-900/40">
            <CardContent className="p-4">
              <span className="text-[10px] uppercase font-mono text-slate-500 block">{met.label}</span>
              <span className={`text-base font-bold mt-1 block ${met.color}`}>{met.value}</span>
              <span className="text-[10px] text-slate-400 block mt-1">{met.detail}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Interactive Signal Injector and Wave controls card */}
      <Card className="border-slate-800 bg-slate-900">
        <CardContent className="p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          {/* Signal Injector Toggles */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-mono font-bold text-slate-400 flex items-center gap-1">
              <Sliders className="w-3.5 h-3.5 text-indigo-400" /> Interactive RTL State Injectors:
            </span>
            <Button
              size="sm"
              variant={injectClkJitter ? "destructive" : "outline"}
              onClick={() => setInjectClkJitter(!injectClkJitter)}
              className="text-[10px] font-mono h-8"
              title="Force clock skew timing mismatch"
            >
              ⚡ {injectClkJitter ? "Jitter Active" : "Inject CLK Jitter"}
            </Button>
            <Button
              size="sm"
              variant={forceOverflow ? "destructive" : "outline"}
              onClick={() => setForceOverflow(!forceOverflow)}
              className="text-[10px] font-mono h-8"
              title="Force high throughput data spill overflow"
            >
              ⚠ {forceOverflow ? "Overflow Overflow Active" : "Force FIFO Overflow"}
            </Button>
            <Button
              size="sm"
              variant={stallBus ? "destructive" : "outline"}
              onClick={() => setStallBus(!stallBus)}
              className="text-[10px] font-mono h-8"
              title="Stop interconnect arbitration"
            >
              ⏸ {stallBus ? "Bus Stalled" : "Stall Interconnect Bus"}
            </Button>
          </div>

          <div className="h-px md:h-8 w-full md:w-px bg-slate-800" />

          {/* Zoom and Play controls */}
          <div className="flex items-center gap-3 justify-between">
            <div className="flex items-center gap-1.5">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 border-slate-800"
                onClick={() => setZoomFactor(Math.max(1, zoomFactor - 1))}
                disabled={zoomFactor <= 1}
              >
                <ZoomOut className="w-3.5 h-3.5 text-slate-400" />
              </Button>
              <span className="text-xs font-mono bg-slate-950 px-2 py-1.5 rounded text-white">{zoomFactor}x Scale</span>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 border-slate-800"
                onClick={() => setZoomFactor(Math.min(4, zoomFactor + 1))}
                disabled={zoomFactor >= 4}
              >
                <ZoomIn className="w-3.5 h-3.5 text-slate-400" />
              </Button>
            </div>

            <Button
              size="sm"
              onClick={() => setIsRunning(!isRunning)}
              className={`font-mono text-xs font-bold gap-1 px-4 ${
                isRunning ? "bg-amber-600 hover:bg-amber-500 text-slate-900" : "bg-indigo-600 hover:bg-indigo-500 text-white"
              }`}
            >
              {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isRunning ? "PAUSE SIM" : "RUN SIM"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Main EDA Tabs Layout */}
      <Tabs defaultValue="waves" className="space-y-6">
        <TabsList className="bg-slate-900 border border-slate-800 p-1">
          <TabsTrigger value="waves" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white text-xs font-mono">
            🎛 Oscilloscope & VCS Waveforms
          </TabsTrigger>
          <TabsTrigger value="power" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white text-xs font-mono">
            ⚡ IR Drop & Dynamic Power
          </TabsTrigger>
          <TabsTrigger value="timing" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white text-xs font-mono">
            ⏱ Static Timing Analyzer
          </TabsTrigger>
        </TabsList>

        <TabsContent value="waves" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left Signal Tree Selector Filter Panel */}
            <Card className="lg:col-span-4 border-slate-800 bg-slate-900/80">
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-sm font-mono text-slate-200 uppercase flex items-center justify-between">
                  <span>Signal Navigator</span>
                  <Badge className="bg-slate-950 border border-slate-800 text-[9px] font-mono">{filteredSignals.length} Active</Badge>
                </CardTitle>
                <div className="relative mt-2">
                  <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
                  <Input
                    placeholder="Filter by net, port, bus..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8 bg-slate-950 border-slate-800 text-xs h-8 text-slate-200"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-3">
                <div className="space-y-3 font-mono text-[11px]">
                  
                  {/* Clocks Signal Group */}
                  <div className="space-y-1">
                    <button
                      onClick={() => toggleGroup("clocks")}
                      className="flex items-center gap-1 w-full text-left font-bold text-slate-400 hover:text-white"
                    >
                      {collapsedGroups.clocks ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      <FolderOpen className="w-3.5 h-3.5 text-[#38bdf8]" />
                      <span>ClockDomain_Gen (Internal Clocks)</span>
                    </button>
                    {!collapsedGroups.clocks && (
                      <div className="pl-6 space-y-1 mt-0.5">
                        {filteredSignals.filter(s => s.group === "clocks").map((sig, idx) => (
                          <div key={idx} className="flex items-center justify-between p-1.5 rounded hover:bg-slate-950 transition">
                            <span className="text-slate-300 truncate">{sig.name}</span>
                            <span className="text-[9px] text-slate-500 font-medium">{sig.type}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Registers & Port Buses Group */}
                  <div className="space-y-1">
                    <button
                      onClick={() => toggleGroup("data_bus")}
                      className="flex items-center gap-1 w-full text-left font-bold text-slate-400 hover:text-white mt-1"
                    >
                      {collapsedGroups.data_bus ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      <FolderOpen className="w-3.5 h-3.5 text-[#a855f7]" />
                      <span>Peripheral_Ports (RTL Nets)</span>
                    </button>
                    {!collapsedGroups.data_bus && (
                      <div className="pl-6 space-y-1 mt-0.5">
                        {filteredSignals.filter(s => s.group === "data_bus").map((sig, idx) => (
                          <div key={idx} className="flex items-center justify-between p-1.5 rounded hover:bg-slate-950 transition">
                            <span className="text-slate-300 truncate">{sig.name}</span>
                            <span className="text-[9px] text-slate-500 font-medium">{sig.type}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Assertions check module */}
                  <div className="space-y-1">
                    <button
                      onClick={() => toggleGroup("assertions")}
                      className="flex items-center gap-1 w-full text-left font-bold text-slate-400 hover:text-white mt-1"
                    >
                      {collapsedGroups.assertions ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      <FolderOpen className="w-3.5 h-3.5 text-[#e11d48]" />
                      <span>UVM_Assertions_Block</span>
                    </button>
                    {!collapsedGroups.assertions && (
                      <div className="pl-6 space-y-1 mt-0.5">
                        {filteredSignals.filter(s => s.group === "assertions").map((sig, idx) => (
                          <div key={idx} className="flex items-center justify-between p-1.5 rounded hover:bg-slate-950 transition">
                            <span className="text-slate-300 truncate">{sig.name}</span>
                            <span className="text-[9px] text-amber-400 font-bold">✔ Assert check</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                </div>
              </CardContent>
            </Card>

            {/* Right Waveform Screen Container */}
            <Card className="lg:col-span-8 border-slate-800 bg-slate-900/90 overflow-hidden">
              <CardHeader className="p-4 pb-2 border-b border-slate-850 flex flex-row items-center justify-between bg-slate-950/40">
                <CardTitle className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase flex items-center gap-1">
                  <Terminal className="w-3.5 h-3.5 text-indigo-400" /> Timing Waveform Simulator Panel
                </CardTitle>
                <div className="text-[10px] font-mono text-slate-500">
                  Cursor marker: <strong className="text-white">{activeCursorTime} ns</strong>
                </div>
              </CardHeader>
              <CardContent className="p-4 space-y-4">
                
                {/* SVG wave generator based on active state */}
                <div className="border border-slate-850 bg-slate-950 p-4 rounded-lg relative overflow-x-auto select-none">
                  <div className="min-w-[620px] space-y-6">
                    {/* Time Ruler SVG Header */}
                    <div className="h-6 flex items-end">
                      <svg viewBox="0 0 500 24" className="w-full font-mono text-[9px] text-slate-500">
                        {/* Major ticks */}
                        <line x1="0" y1="20" x2="500" y2="20" stroke="#334155" strokeWidth="1" />
                        {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((t) => {
                          const xPos = t * 4.8;
                          return (
                            <g key={t}>
                              <line x1={xPos} y1="12" x2={xPos} y2="20" stroke="#475569" strokeWidth="1" />
                              <text x={xPos - 5} y="8" fill="#64748b">{t}ns</text>
                            </g>
                          );
                        })}
                      </svg>
                    </div>

                    {/* Clock fast signal wave rendering */}
                    <div className="flex items-center border-b border-slate-900 pb-2">
                      <div className="w-1/4 pr-4 truncate text-xs font-mono font-bold text-slate-300">tb.clk_fast</div>
                      <div className="w-3/4">
                        <svg viewBox="0 0 500 30" style={{ transform: `scaleX(${zoomFactor / 2})` }} className="w-full h-8 overflow-visible">
                          <path
                            d="M 0,25 L 24,25 L 24,5 L 48,5 L 48,25 L 72,25 L 72,5 L 96,5 L 96,25 L 120,25 L 120,5 L 144,5 L 144,25 L 168,25 L 168,5 L 192,5 L 192,25 L 216,25 L 216,5 L 240,5 L 240,25 L 264,25 L 264,5 L 288,5 L 288,25 L 312,25 L 312,5 L 336,5 L 336,25 L 360,25 L 360,5 L 384,5 L 384,25 L 408,25 L 408,5 L 432,5 L 432,25 L 456,25 L 456,5 L 480,5 L 480,25 L 500,25"
                            fill="none"
                            stroke="#34d399"
                            strokeWidth="2.5"
                          />
                        </svg>
                      </div>
                    </div>

                    {/* Clock slow signal, affected by jitter */}
                    <div className="flex items-center border-b border-slate-900 pb-2">
                      <div className="w-1/4 pr-4 truncate text-xs font-mono font-bold text-slate-300">tb.clk_slow</div>
                      <div className="w-3/4 text-purple-400">
                        <svg viewBox="0 0 500 30" style={{ transform: `scaleX(${zoomFactor / 2})` }} className="w-full h-8 overflow-visible">
                          {injectClkJitter ? (
                            // Jitter active - messy waveforms showing skew!
                            <path
                              d="M 0,25 L 48,25 L 48,5 L 82,5 L 82,25 L 130,25 L 130,5 L 165,5 L 165,25 L 210,25 L 210,5 L 235,5 L 235,25 L 302,25 L 302,5 L 350,5 L 350,25 L 402,25 L 402,5 L 442,5 L 442,25 L 500,25"
                              fill="none"
                              stroke="#e11d48"
                              strokeWidth="2.5"
                            />
                          ) : (
                            // Clean clock
                            <path
                              d="M 0,25 L 48,25 L 48,5 L 96,5 L 96,25 L 144,25 L 144,5 L 192,5 L 192,25 L 240,25 L 240,5 L 288,5 L 288,25 L 336,25 L 336,5 L 384,5 L 384,25 L 432,25 L 432,5 L 480,5 L 480,25 L 500,25"
                              fill="none"
                              stroke="#14b8a6"
                              strokeWidth="2.5"
                            />
                          )}
                        </svg>
                      </div>
                    </div>

                    {/* Data input bus hex blocks drawing */}
                    <div className="flex items-center border-b border-slate-900 pb-2">
                      <div className="w-1/4 pr-4 truncate text-xs font-mono font-bold text-slate-300">dut.data_in [7:0]</div>
                      <div className="w-3/4">
                        <svg viewBox="0 0 500 30" style={{ transform: `scaleX(${zoomFactor / 2})` }} className="w-full h-8 overflow-visible">
                          {/* Solder blocks to represent parallel Hex buses */}
                          <defs>
                            <g id="hex-block">
                              <polygon points="0,15 8,5 88,5 96,15 88,25 8,25" fill="#1e1b4b" stroke="#6366f1" strokeWidth="1.5" />
                            </g>
                          </defs>
                          <use href="#hex-block" x="0" y="0" />
                          <use href="#hex-block" x="96" y="0" />
                          <use href="#hex-block" x="192" y="0" />
                          <use href="#hex-block" x="288" y="0" />
                          <use href="#hex-block" x="384" y="0" />
                          {/* Inner hexadecimal text coordinates */}
                          <text x="35" y="18" fill="#e0e7ff" className="text-[10px] font-mono">
                            {forceOverflow ? "0xFF (WARN)" : "0x00_IDLE"}
                          </text>
                          <text x="135" y="18" fill="#e0e7ff" className="text-[10px] font-mono">0x12_OP_B</text>
                          <text x="235" y="18" fill="#e0e7ff" className="text-[10px] font-mono">0x25_OP_C</text>
                          <text x="331" y="18" fill="#e0e7ff" className="text-[10px] font-mono">0x08_OP_D</text>
                          <text x="427" y="18" fill="#e0e7ff" className="text-[10px] font-mono">0x30_DONE</text>
                        </svg>
                      </div>
                    </div>

                    {/* Vector States string tag line */}
                    <div className="flex items-center">
                      <div className="w-1/4 pr-4 truncate text-xs font-mono font-bold text-slate-300">dut.state [3:0]</div>
                      <div className="w-3/4">
                        <div className="flex justify-between bg-slate-900 border border-slate-800 p-1.5 rounded font-mono text-[10px] text-indigo-400">
                          {stallBus ? (
                            <span className="text-rose-500 font-extrabold w-full text-center">⚠ BUS CRITICAL COLLISION (STALLED)</span>
                          ) : (
                            <>
                              <span>[0ns] IDLE</span>
                              <span>[20ns] SETUP</span>
                              <span>[40ns] PROC</span>
                              <span>[60ns] WAIT</span>
                              <span>[80ns] RET_OK</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Assertion monitoring log block (Tripped indicators) */}
                <div className="pt-2 border-t border-slate-850">
                  <span className="text-xs font-mono font-bold text-slate-300 block mb-2">VCS Real-time Register Checks (Assertions Assert properties)</span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    
                    <div className={`p-3 rounded-lg border ${
                      injectClkJitter ? "bg-rose-950/40 border-rose-500/30 text-rose-200" : "bg-slate-950/40 border-slate-850 text-slate-300"
                    }`}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-mono font-bold">assert_clk_period_skew</span>
                        <Badge className={injectClkJitter ? "bg-rose-600 text-white" : "bg-emerald-950 text-emerald-400 border border-emerald-500/20"}>
                          {injectClkJitter ? "TRIPPED VIOLATOR" : "VERIFIED OK"}
                        </Badge>
                      </div>
                      <p className="text-[10px] text-slate-400 line-clamp-2">
                        Checks that fast domain clock edge doesn't skew more than 15ps. {injectClkJitter && "Timing violated on reg_core_alu_b at 40ns."}
                      </p>
                    </div>

                    <div className={`p-3 rounded-lg border ${
                      forceOverflow ? "bg-rose-950/40 border-rose-500/30 text-rose-200" : "bg-slate-950/40 border-slate-850 text-slate-300"
                    }`}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-mono font-bold">assert_no_overflow_spi_buffer</span>
                        <Badge className={forceOverflow ? "bg-rose-600 text-white" : "bg-emerald-950 text-emerald-400 border border-emerald-500/20"}>
                          {forceOverflow ? "BUG DETECTED (0xFF)" : "VERIFIED OK"}
                        </Badge>
                      </div>
                      <p className="text-[10px] text-slate-400 line-clamp-2">
                        Checks that high throughput ports do not saturate L2 buffer limits. {forceOverflow && "Tripped: Buffer saturated. Reset code expected."}
                      </p>
                    </div>

                  </div>
                </div>

              </CardContent>
            </Card>

          </div>
        </TabsContent>

        {/* Dynamic IR Drop Power Tab content */}
        <TabsContent value="power" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <Card className="lg:col-span-8 border-slate-800 bg-slate-900">
              <CardHeader>
                <CardTitle className="text-sm font-mono uppercase text-slate-300">PPA Active Dynamic IR Curve</CardTitle>
                <CardDescription className="text-xs">
                  Power curves computed dynamically depending on frequency, processed nodes, and clock configurations.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={powerData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                    <XAxis dataKey="time" />
                    <YAxis label={{ value: "Power (mW)", angle: -90, position: "insideLeft" }} />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="Dynamic" stackId="1" stroke="#6366f1" fill="#6366f1" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="Static" stackId="1" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.4} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="lg:col-span-4 border-slate-800 bg-slate-900 flex flex-col justify-between">
              <CardHeader>
                <CardTitle className="text-sm font-mono uppercase text-slate-300">IR-Drop Summary</CardTitle>
                <CardDescription className="text-xs">Cell leakage and voltage fluctuations.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 self-stretch flex-1 flex flex-col justify-between">
                <div className="bg-slate-950 p-4 rounded border border-slate-850 space-y-3">
                  <div className="flex justify-between text-xs font-mono text-slate-400">
                    <span>Target V_dd Voltage:</span>
                    <span className="text-white font-bold">1.08 V</span>
                  </div>
                  <div className="flex justify-between text-xs font-mono text-slate-400">
                    <span>Avg Dynamic Drop:</span>
                    <span className="text-indigo-400 font-bold">1.2%</span>
                  </div>
                  <div className="flex justify-between text-xs font-mono text-slate-400">
                    <span>Power Saving mode:</span>
                    <span className="text-emerald-400 font-bold">Clock Gating active</span>
                  </div>
                </div>

                <div className="bg-slate-950 p-4 rounded border border-slate-850 text-center">
                  <span className="text-[10px] text-slate-500 font-mono block uppercase">Computed Synthesis Heatmap</span>
                  <span className="text-2xl font-extrabold text-[#38bdf8] font-mono mt-2 block">1.25 W/cm²</span>
                  <span className="text-[10px] text-slate-400 block mt-1">Excellent thermal envelope under multi-Vt</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Static Timing Analyzer Tab content */}
        <TabsContent value="timing" className="space-y-4">
          <Card className="border-slate-800 bg-slate-900">
            <CardHeader>
              <CardTitle className="text-sm font-mono uppercase text-slate-300">Worst Slack Paths (PrimeTime Analyzer Output)</CardTitle>
              <CardDescription className="text-xs">
                Static Timing analysis showing setup/hold slack violations. Click to examine paths.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-slate-950 rounded-lg overflow-hidden border border-slate-850">
                <table className="w-full font-mono text-[11px] text-left text-slate-300">
                  <thead className="bg-slate-900 text-slate-400 border-b border-slate-800 text-[10px]">
                    <tr>
                      <th className="p-3">Source-to-Destination Wire Path</th>
                      <th className="p-3">Required Setup</th>
                      <th className="p-3">Required Hold</th>
                      <th className="p-3">Margin Slack</th>
                      <th className="p-3">VCS Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {timingPaths.map((tp, idx) => (
                      <tr key={idx} className="border-b border-slate-900 hover:bg-slate-900/60 transition">
                        <td className="p-3 text-slate-200">{tp.path}</td>
                        <td className="p-3">{tp.setup}</td>
                        <td className="p-3">{tp.hold}</td>
                        <td className="p-3 font-bold">{tp.slack}</td>
                        <td className="p-3">
                          {tp.status === "pass" && <span className="text-emerald-400 bg-emerald-950/40 py-1 px-2 rounded border border-emerald-500/10">MET</span>}
                          {tp.status === "crit" && <span className="text-rose-400 bg-rose-950/40 py-1 px-2 rounded border border-rose-500/10">VIOLATOR</span>}
                          {tp.status === "warn" && <span className="text-amber-500 bg-amber-950/40 py-1 px-2 rounded border border-amber-500/10">MARGIN</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
