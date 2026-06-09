import { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  Clock,
  Target,
  Bug,
  TestTube,
  TrendingUp,
  Activity,
  Play,
  RefreshCw,
  Layers,
  Server,
  ShieldCheck,
  ChevronRight,
  ChevronDown,
  Terminal,
  FolderLock
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

// Initial static dataset
const initialTestSuites = [
  { name: "ALU Functional Tests", total: 245, passed: 242, failed: 2, pending: 1, coverage: 92 },
  { name: "Memory Controller Tests", total: 189, passed: 185, failed: 3, pending: 1, coverage: 88 },
  { name: "UART Protocol Tests", total: 156, passed: 154, failed: 1, pending: 1, coverage: 95 },
  { name: "Clock Domain Crossing", total: 128, passed: 122, failed: 4, pending: 2, coverage: 78 },
  { name: "Reset Sequence Tests", total: 95, passed: 95, failed: 0, pending: 0, coverage: 100 },
  { name: "Edge Case Scenarios", total: 110, passed: 107, failed: 2, pending: 1, coverage: 82 },
];

export default function VerificationCenter() {
  // Test Regression simulation states
  const [testSuites, setTestSuites] = useState(initialTestSuites);
  const [isRegressionRunning, setIsRegressionRunning] = useState(false);
  const [regressionProgress, setRegressionProgress] = useState(0);
  const [activeUvmClass, setActiveUvmClass] = useState<string>("alu_driver");

  // Covergroup Heatmap data matrix (for ALU instructions, pipeline stalls, error injects)
  const coverpoints = [
    { name: "opcode_bins", hit: 124, goal: 128, rate: 96.8, type: "Functional" },
    { name: "operand_a_zero", hit: 10, goal: 10, rate: 100.0, type: "Functional" },
    { name: "operand_b_max", hit: 8, goal: 10, rate: 80.0, type: "Functional" },
    { name: "stall_on_write", hit: 45, goal: 45, rate: 100.0, type: "Protocol" },
    { name: "back_to_back_ops", hit: 82, goal: 95, rate: 86.3, type: "Protocol" },
    { name: "async_rst_during_op", hit: 3, goal: 5, rate: 60.0, type: "Error Inject" },
    { name: "clk_jitter_spike", hit: 4, goal: 5, rate: 80.0, type: "Error Inject" },
    { name: "fifo_full_write", hit: 20, goal: 20, rate: 100.0, type: "FIFO Bins" },
    { name: "fifo_empty_read", hit: 15, goal: 20, rate: 75.0, type: "FIFO Bins" }
  ];

  // Run randomized regression simulation
  const startRegressionSuite = () => {
    setIsRegressionRunning(true);
    setRegressionProgress(10);
    
    const interval = setInterval(() => {
      setRegressionProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsRegressionRunning(false);
          // Optimize/Update standard dataset showing a highly successful run!
          setTestSuites(current =>
            current.map(suite => ({
              ...suite,
              passed: suite.passed + (suite.failed > 0 ? 1 : 0),
              failed: Math.max(0, suite.failed - 1),
              coverage: Math.min(100, suite.coverage + Math.round(Math.random() * 3))
            }))
          );
          return 100;
        }
        return prev + 15;
      });
    }, 400);
  };

  return (
    <div className="p-6 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-850 pb-5">
        <div>
          <div className="flex items-center gap-1.5 mb-1">
            <TestTube className="w-4 h-4 text-indigo-400" />
            <span className="text-[11px] font-mono tracking-wider text-slate-400 uppercase">UVM SystemVerilog Verification Suite</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight font-sans">Verification Cockpit & Regressions</h1>
          <p className="text-slate-400 text-sm">
            Monitor functional coverage targets, debug testbench structures, and trigger active test suites.
          </p>
        </div>

        {/* Global actions */}
        <div className="flex gap-2.5">
          <Button
            onClick={startRegressionSuite}
            disabled={isRegressionRunning}
            className={`font-mono text-xs font-bold px-4 h-9 text-white ${
              isRegressionRunning ? "bg-amber-600 animate-pulse" : "bg-indigo-600 hover:bg-indigo-500"
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 mr-1 ${isRegressionRunning ? "animate-spin" : ""}`} />
            {isRegressionRunning ? `RUNNING SUITE (${regressionProgress}%)` : "LAUNCH REGRESSION SUITE"}
          </Button>
        </div>
      </div>

      {/* Regression Suite progress overlay if running */}
      {isRegressionRunning && (
        <div className="p-4 bg-slate-900 border border-indigo-500/35 rounded-xl space-y-2 animate-in slide-in-from-top duration-300">
          <div className="flex justify-between text-xs font-mono text-slate-300">
            <span>UVM VCS Simulator running: Compiling ALU instruction netlist...</span>
            <span className="text-indigo-400 font-bold">{regressionProgress}% completed</span>
          </div>
          <Progress value={regressionProgress} className="h-2 bg-slate-950" />
        </div>
      )}

      {/* Advanced Verification Metrics (Maturity Tracker) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Tests Run", value: "923 Tests", color: "text-indigo-400" },
          { label: "Overall Code Coverage", value: "89.2% (SV Direct)", color: "text-emerald-400" },
          { label: "Active Assertion Failures", value: "0 Failures", color: "text-emerald-400" },
          { label: "UVM Env Health Index", value: "Score: 10/10", color: "text-sky-400" }
        ].map((met, idx) => (
          <Card key={idx} className="border-slate-800 bg-slate-900/40">
            <CardContent className="p-4">
              <span className="text-[10px] uppercase font-mono text-slate-500 block">{met.label}</span>
              <span className={`text-base font-bold mt-1 block ${met.color}`}>{met.value}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="regression" className="space-y-6">
        <TabsList className="bg-slate-900 border border-slate-800 p-1">
          <TabsTrigger value="regression" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white text-xs font-mono">
            📊 active test suites
          </TabsTrigger>
          <TabsTrigger value="coverage" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white text-xs font-mono">
            🎯 functional coverage mapping
          </TabsTrigger>
          <TabsTrigger value="uvm" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white text-xs font-mono">
            🌳 Unified Verification Methodology (UVM) Tree
          </TabsTrigger>
        </TabsList>

        {/* Test Suites regression list tab */}
        <TabsContent value="regression" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* List Table (Col Span 8) */}
            <Card className="lg:col-span-8 border-slate-850 bg-slate-900">
              <CardHeader className="pb-3 border-b border-slate-850">
                <CardTitle className="text-sm font-mono text-slate-300 uppercase">Verification Regression Suites</CardTitle>
                <CardDescription className="text-xs">Summary of compiled test suites and assertions.</CardDescription>
              </CardHeader>
              <CardContent className="p-4">
                <div className="bg-slate-950 border border-slate-850 rounded-lg overflow-hidden">
                  <table className="w-full text-left font-mono text-[11px] text-slate-300">
                    <thead className="bg-slate-900 text-slate-400 text-[10px] border-b border-slate-800">
                      <tr>
                        <th className="p-3">Test Suite Name</th>
                        <th className="p-3">Total Bins</th>
                        <th className="p-3">Pass/Fail</th>
                        <th className="p-3">Coverage Rate</th>
                        <th className="p-3">VCS Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {testSuites.map((suite, idx) => (
                        <tr key={idx} className="border-b border-slate-900 hover:bg-slate-900/45 transition">
                          <td className="p-3 font-semibold text-slate-100">{suite.name}</td>
                          <td className="p-3">{suite.total}</td>
                          <td className="p-3">
                            <span className="text-emerald-400 font-bold">{suite.passed}</span> / <span className={suite.failed > 0 ? "text-rose-450 text-rose-500 font-bold" : "text-slate-500"}>{suite.failed}</span>
                          </td>
                          <td className="p-3">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-white w-8 text-right">{suite.coverage}%</span>
                              <div className="w-16 h-1.5 bg-slate-900 rounded-full overflow-hidden">
                                <div className="h-full bg-indigo-500" style={{ width: `${suite.coverage}%` }} />
                              </div>
                            </div>
                          </td>
                          <td className="p-3">
                            {suite.failed === 0 ? (
                              <Badge className="bg-emerald-950 border border-emerald-500/20 text-emerald-400 text-[9px] font-mono">SUITE_PASSED</Badge>
                            ) : (
                              <Badge className="bg-rose-950 border border-rose-500/20 text-rose-400 text-[9px] font-mono">ASSERT_FAIL</Badge>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Regression Summary Side (Col Span 4) */}
            <Card className="lg:col-span-4 border-slate-850 bg-slate-900 flex flex-col justify-between self-stretch">
              <CardHeader className="pb-3 border-b border-slate-850">
                <CardTitle className="text-sm font-mono text-slate-300 uppercase">Verification Progress Chart</CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-4">
                <div className="h-[200px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={testSuites}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                      <XAxis dataKey="name" tick={{ fontSize: 8 }} hide />
                      <YAxis tick={{ fontSize: 9 }} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="passed" name="Tests Passed" fill="#34d399" />
                      <Bar dataKey="failed" name="Tests Failed" fill="#f87171" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="p-3.5 bg-slate-950 border border-slate-850 rounded-lg text-xs font-mono text-slate-400 space-y-2">
                  <div className="flex justify-between">
                    <span>Total Netlist coverage:</span>
                    <strong className="text-white">93.2%</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>UVM constraints solved:</span>
                    <strong className="text-emerald-400">100%</strong>
                  </div>
                </div>
              </CardContent>
            </Card>

          </div>
        </TabsContent>

        {/* Covergroup Coverage Bins Heatmap Tab content */}
        <TabsContent value="coverage" className="space-y-4">
          <Card className="border-slate-850 bg-slate-900">
            <CardHeader>
              <CardTitle className="text-sm font-mono uppercase text-slate-300">SystemVerilog Coverpoints Covergroups Heatmap</CardTitle>
              <CardDescription className="text-xs">
                A visual dashboard illustrating structural hit-status for operand permutations, opcodes, and control protocols.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {coverpoints.map((cp, idx) => (
                  <div key={idx} className="bg-slate-950 border border-slate-850 rounded-lg p-4 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-xs font-bold text-white block font-mono">{cp.name}</span>
                        <span className="text-[10px] text-slate-500 font-mono mt-0.5 block">{cp.type} Group</span>
                      </div>
                      <Badge className={
                        cp.rate === 100 
                          ? "bg-emerald-950 text-emerald-400 border border-emerald-500/20 text-[9px] font-mono" 
                          : "bg-indigo-950 text-indigo-400 border border-indigo-700/20 text-[9px] font-mono"
                      }>
                        {cp.rate === 100 ? "FULLY HIT" : `${cp.rate}%`}
                      </Badge>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px] font-mono text-slate-400">
                        <span>Captured Hits:</span>
                        <span>{cp.hit} / {cp.goal} bins</span>
                      </div>
                      <Progress value={cp.rate} className="h-1.5 bg-slate-905 bg-slate-900" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Interactive UVM Component tree Explorer */}
        <TabsContent value="uvm" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* Component Tree directory (Col Span 5) */}
            <Card className="lg:col-span-5 border-slate-850 bg-slate-900">
              <CardHeader className="pb-3 border-b border-slate-850">
                <CardTitle className="text-sm font-mono text-slate-300 uppercase">Interactive UVM Class Structure</CardTitle>
                <CardDescription className="text-xs">Explore how the testbench objects connect under VCS runtime.</CardDescription>
              </CardHeader>
              <CardContent className="p-4 space-y-2 text-xs font-mono">
                
                {/* Simulated folder directory mapping */}
                <div className="space-y-2">
                  <div className="p-2 bg-slate-950 rounded border border-slate-850">
                    <span className="text-indigo-400">uvm_test_top (class alu_base_test)</span>
                    <div className="pl-4 mt-2 space-y-1 border-l border-slate-800">
                      
                      <div className="p-1.5 rounded hover:bg-slate-900/60 cursor-pointer text-slate-300">
                        📁 <span className="font-bold text-slate-200">alu_env</span> (Environment Block)
                        <div className="pl-4 mt-1.5 space-y-1 border-l border-indigo-900">
                          
                          {/* Actor driver */}
                          <div 
                            onClick={() => setActiveUvmClass("alu_driver")}
                            className={`p-1.5 rounded flex items-center justify-between transition cursor-pointer ${
                              activeUvmClass === "alu_driver" ? "bg-indigo-600/20 border border-indigo-700/50 text-white" : "hover:bg-slate-950/60"
                            }`}
                          >
                            <span>🔌 <strong>alu_driver</strong> (uvm_driver)</span>
                            <Badge className="bg-emerald-950 text-emerald-400 border border-emerald-500/20 text-[8px]">Active</Badge>
                          </div>

                          {/* Monitor detector */}
                          <div 
                            onClick={() => setActiveUvmClass("alu_monitor")}
                            className={`p-1.5 rounded flex items-center justify-between transition cursor-pointer ${
                              activeUvmClass === "alu_monitor" ? "bg-indigo-600/20 border border-indigo-700/50 text-white" : "hover:bg-slate-950/60"
                            }`}
                          >
                            <span>👁 <strong>alu_monitor</strong> (uvm_monitor)</span>
                            <Badge className="bg-emerald-950 text-emerald-400 border border-emerald-500/20 text-[8px]">Active</Badge>
                          </div>

                          {/* Sequencer trigger */}
                          <div 
                            onClick={() => setActiveUvmClass("alu_sequencer")}
                            className={`p-1.5 rounded flex items-center justify-between transition cursor-pointer ${
                              activeUvmClass === "alu_sequencer" ? "bg-indigo-600/20 border border-indigo-700/50 text-white" : "hover:bg-slate-950/60"
                            }`}
                          >
                            <span>🧠 <strong>alu_sequencer</strong> (uvm_sequencer)</span>
                            <Badge className="bg-indigo-950 text-indigo-400 border border-indigo-700/20 text-[8px]">Linked</Badge>
                          </div>

                          {/* Scoreboard verification logic */}
                          <div 
                            onClick={() => setActiveUvmClass("alu_scoreboard")}
                            className={`p-1.5 rounded flex items-center justify-between transition cursor-pointer ${
                              activeUvmClass === "alu_scoreboard" ? "bg-indigo-600/20 border border-indigo-700/50 text-white" : "hover:bg-slate-950/60"
                            }`}
                          >
                            <span>⚖ <strong>alu_scoreboard</strong> (uvm_scoreboard)</span>
                            <Badge className="bg-emerald-950 text-emerald-400 border border-emerald-500/20 text-[8px]">Active</Badge>
                          </div>

                        </div>
                      </div>

                    </div>
                  </div>
                </div>

              </CardContent>
            </Card>

            {/* Class context details panel (Col Span 7) */}
            <Card className="lg:col-span-7 border-slate-850 bg-slate-900 flex flex-col justify-between">
              <CardHeader className="pb-3 border-b border-slate-855 border-b border-slate-850 bg-slate-950/40">
                <CardTitle className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-indigo-400" /> UVM class Inspector
                </CardTitle>
                <div className="text-[11px] font-mono text-slate-500">
                  Target Object: <strong className="text-white">{activeUvmClass}.sv</strong>
                </div>
              </CardHeader>
              <CardContent className="p-4 space-y-4 flex-1 flex flex-col justify-between">
                
                {/* Displays file specification description */}
                <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 font-serif text-slate-300 space-y-3 h-64 overflow-y-auto">
                  {activeUvmClass === "alu_driver" && (
                    <>
                      <h4 className="font-mono text-xs font-bold text-[#38bdf8]">class alu_driver extends uvm_driver#(alu_seq_item);</h4>
                      <p className="text-xs text-slate-450 text-slate-400 font-sans mt-2 leading-relaxed">
                        Responsible for pulling transaction requests from the sequencer, decoding instruction types, and driving them onto the virtual interface ports at correct clock edges. Handles operand injection, reset signals assertion, and clock tree jitter tolerances.
                      </p>
                      <div className="bg-slate-900 p-2.5 rounded font-mono text-[10px] text-emerald-400 border border-slate-800">
                        {`// Driving logic loop\nvirtual task drive_item(alu_seq_item item);\n  v_inf.op_ctrl <= item.opcode;\n  v_inf.data_a  <= item.operand_a;\n  @(posedge v_inf.clk);\nendtask\n`}
                      </div>
                    </>
                  )}

                  {activeUvmClass === "alu_monitor" && (
                    <>
                      <h4 className="font-mono text-xs font-bold text-[#38bdf8]">class alu_monitor extends uvm_monitor;</h4>
                      <p className="text-xs text-slate-400 font-sans mt-2 leading-relaxed">
                        Sniffs the virtual interface signals passively. Packs captured pin activities (operand outputs, carry flags, overflow triggers) into alu_seq_item containers, then broadcasts them through analysis ports to the scoreboard for exact verification.
                      </p>
                      <div className="bg-slate-900 p-2.5 rounded font-mono text-[10px] text-emerald-400 border border-slate-800">
                        {`// Sniffing logic loop\nvirtual task collect_data();\n  forever begin\n    @(posedge v_inf.clk);\n    if (v_inf.valid && !v_inf.stall) begin\n      tx.out <= v_inf.data_out;\n      ap.write(tx);\n    end\n  end\nendtask\n`}
                      </div>
                    </>
                  )}

                  {activeUvmClass === "alu_sequencer" && (
                    <>
                      <h4 className="font-mono text-xs font-bold text-[#38bdf8]">class alu_sequencer extends uvm_sequencer#(alu_seq_item);</h4>
                      <p className="text-xs text-slate-400 font-sans mt-2 leading-relaxed">
                        Manages the dispatch order of test vector stimulus blocks. Solves random constraints generated by the testbase configuration, ensuring randomized combinations are checked without pipeline stalls.
                      </p>
                    </>
                  )}

                  {activeUvmClass === "alu_scoreboard" && (
                    <>
                      <h4 className="font-mono text-xs font-bold text-[#38bdf8]">class alu_scoreboard extends uvm_scoreboard;</h4>
                      <p className="text-xs text-slate-400 font-sans mt-2 leading-relaxed">
                        Compares actual RTL behavior with an ideal software golden model. If the outputs mismatch on any positive edge, the scoreboard flags an assertion violator and issues a uvm_error flag instantly.
                      </p>
                      <div className="bg-slate-900 p-2.5 rounded font-mono text-[10px] text-emerald-400 border border-slate-800">
                        {`// Scoreboard compare logic\nif (actual_data !== golden_model_data) begin\n  \`uvm_error("COMP_FAIL", "Data mismatch detected!")\nend\n`}
                      </div>
                    </>
                  )}
                </div>

                <div className="p-3.5 bg-slate-950 border border-slate-850 rounded-lg text-xs font-mono flex items-center justify-between mt-3 text-slate-400">
                  <span>Class check: <strong>No compilation errors</strong></span>
                  <Badge className="bg-indigo-950 border border-indigo-700/50 text-indigo-400 text-[10px]">UVM 1.2 SV-Verified</Badge>
                </div>
              </CardContent>
            </Card>

          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
