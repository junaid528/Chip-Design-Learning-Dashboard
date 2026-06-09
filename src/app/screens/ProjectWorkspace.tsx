import { useState } from "react";
import {
  FolderKanban,
  Plus,
  MoreVertical,
  Users,
  Calendar,
  Tag,
  CheckCircle2,
  Circle,
  Clock,
  AlertCircle,
  FileCode,
  GitBranch,
  MessageSquare,
  Sparkles,
  Command,
  Send,
  Code2,
  HelpCircle,
  Copy,
  Loader2,
  Trash2,
  BookmarkCheck,
  ChevronRight
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Input } from "../components/ui/input";

const projects = [
  {
    id: 1,
    name: "ALU Design Project",
    description: "32-bit pipelined Arithmetic Logic Unit supporting custom hardware instructions",
    status: "in-progress",
    progress: 75,
    dueDate: "June 20, 2026",
    team: ["JD", "AS", "MK"],
    tags: ["RTL", "Verilog", "Core"],
    tasks: { total: 12, completed: 9 },
    spec: "Implement custom RV32I set with direct carry lookahead and carry save adder optimizations."
  },
  {
    id: 2,
    name: "UART Controller Core",
    description: "Serial line communication controller core with custom baud rates and parity engines",
    status: "in-progress",
    progress: 42,
    dueDate: "June 25, 2026",
    team: ["JD", "RK"],
    tags: ["Communication", "Peripheral"],
    tasks: { total: 8, completed: 4 },
    spec: "Synthesizable baud rate generator with dual-register configurations."
  },
  {
    id: 3,
    name: "FIFO Memory synchronizer",
    description: "Asynchronous dual-clock FIFO design with Gray code pointer synchronization",
    status: "completed",
    progress: 100,
    dueDate: "June 5, 2026",
    team: ["JD", "AS"],
    tags: ["Memory", "Synchronizer"],
    tasks: { total: 10, completed: 10 },
    spec: "Dual-port block-RAM memory with 2-stage synchronizers on read/write pointers."
  },
  {
    id: 4,
    name: "RISC-V Chiplet Interconnect",
    description: "Clock domain crossing (CDC) bus hub supporting synchronous APB transactions",
    status: "planning",
    progress: 15,
    dueDate: "July 1, 2026",
    team: ["JD"],
    tags: ["Timing", "Bus CDC"],
    tasks: { total: 15, completed: 2 },
    spec: "Verify proper clock domain transfer handshakes using multi-flop CDC registers."
  }
];

const designStages = [
  { name: "Specification (Product Outline)", status: "completed", progress: 100 },
  { name: "RTL Design (Verilog Modules)", status: "in-progress", progress: 85 },
  { name: "Verification (SystemVerilog / UVM)", status: "in-progress", progress: 68 },
  { name: "Synthesis (GDSII Synthesis)", status: "pending", progress: 0 },
  { name: "Timing Analysis (STA Slack checks)", status: "pending", progress: 0 }
];

export default function ProjectWorkspace() {
  const [selectedProject, setSelectedProject] = useState(projects[0]);
  
  // AI Engineering Mentor States
  const [mentorInput, setMentorInput] = useState("");
  const [mentorMode, setMentorMode] = useState("RTL Coding"); // RTL Coding, Verification, CDC Timing, General Specs
  const [aiReplies, setAiReplies] = useState<Array<{ sender: "user" | "mentor"; text: string; time: string }>>([
    {
      sender: "mentor",
      text: "Greetings Engr. John. I am your specialized Semiconductor AI Mentor. Choose an engineering module or type your Verilog questions below.",
      time: "Now"
    }
  ]);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const getStatusColor = (status: string) => {
    if (status === "completed") return "bg-green-600 border-green-500 text-white";
    if (status === "in-progress") return "bg-indigo-600 border-indigo-550 text-white";
    return "bg-slate-800 border-slate-700 text-slate-300";
  };

  const getStageIcon = (status: string) => {
    if (status === "completed") return <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />;
    if (status === "in-progress") return <Clock className="w-4 h-4 text-indigo-400 flex-shrink-0" />;
    return <Circle className="w-4 h-4 text-slate-600 flex-shrink-0" />;
  };

  // Preset triggers for Silicon Architect
  const presetPrompts = [
    { label: "Dual-Clock FIFO Spec", text: "Create a complete, synthesizable dual-port asynchronous FIFO synchronizer module in Verilog." },
    { label: "Verilog UART RTL", text: "Write a high-performance synthesizable UART receiver block in synthesizable Verilog with comments." },
    { label: "Explain CDC Handshake", text: "How do I implement a safe 2-stage D-type flip-flop synchronizer to avoid metastability during Clock Domain Crossings (CDC)?" }
  ];

  // Call the server Gemini endpoint
  const askGeminiMentor = async (queryText: string) => {
    if (!queryText.trim()) return;

    // Add user question to timeline
    const updatedHistory = [
      ...aiReplies,
      { sender: "user" as const, text: queryText, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    ];
    setAiReplies(updatedHistory);
    setMentorInput("");
    setIsAiLoading(true);

    try {
      const response = await fetch("/api/mentor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          prompt: queryText,
          mode: mentorMode,
          model: "gemini-3.5-flash"
        })
      });

      const data = await response.json();
      if (data.success) {
        setAiReplies([
          ...updatedHistory,
          { sender: "mentor" as const, text: data.text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
        ]);
      } else {
        setAiReplies([
          ...updatedHistory,
          { sender: "mentor" as const, text: `Mentor Offline Error: ${data.error || "Please try again later."}`, time: "Now" }
        ]);
      }
    } catch (err: any) {
      setAiReplies([
        ...updatedHistory,
        { sender: "mentor" as const, text: "VCS offline error. Failed to reach the Gemini API core. Please verify GEMINI_API_KEY.", time: "Now" }
      ]);
    } finally {
      setIsAiLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="p-6 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-850 pb-5">
        <div>
          <div className="flex items-center gap-1.5 mb-1">
            <Command className="w-4 h-4 text-indigo-400" />
            <span className="text-[11px] font-mono tracking-wider text-slate-400 uppercase">ASIC & FPGA Sandbox</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Active Hardware Workspace</h1>
          <p className="text-slate-400 text-sm">
            Configure netlists, track specification milestones, or pair-program with the AI Semiconductor Mentor.
          </p>
        </div>
        <Button className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs gap-1">
          <Plus className="w-4 h-4" /> New Netlist Project
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Aspect: Project cards and design progress tracks (Col span 7) */}
        <div className="lg:col-span-7 space-y-6">
          <Card className="border-slate-800 bg-slate-900">
            <CardHeader className="pb-3 border-b border-slate-850">
              <CardTitle className="text-sm font-mono uppercase tracking-wider text-slate-300 flex items-center justify-between">
                <span>RTL Module Portfolio</span>
                <Badge className="bg-slate-950 text-indigo-400 text-xs border border-slate-800">{projects.length} Active</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-3">
              {projects.map((project) => (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className={`p-4 rounded-lg border transition-all cursor-pointer ${
                    selectedProject.id === project.id
                      ? "border-indigo-500 bg-indigo-950/20"
                      : "border-slate-800 bg-slate-950 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-sm text-white">{project.name}</h3>
                        <Badge className={`${getStatusColor(project.status)} text-[10px] font-mono`}>
                          {project.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{project.description}</p>
                    </div>

                    <div className="flex gap-1">
                      {project.tags.map((tg, i) => (
                        <Badge key={i} variant="outline" className="text-[9px] border-slate-800 font-mono text-slate-300">
                          {tg}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Tasks progress bars */}
                  <div className="grid grid-cols-3 gap-4 text-xs font-mono mb-2">
                    <div>
                      <span className="text-slate-500 block">RTL Ready</span>
                      <span className="text-slate-200 mt-0.5 block">{project.progress}%</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Task Count</span>
                      <span className="text-slate-200 mt-0.5 block">{project.tasks.completed} / {project.tasks.total}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Signoff Target</span>
                      <span className="text-slate-300 mt-0.5 block">{project.dueDate}</span>
                    </div>
                  </div>
                  <Progress value={project.progress} className="h-1.5 bg-slate-900" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Core Silicon Specifications & Milestones */}
          <Card className="border-slate-800 bg-slate-900">
            <CardHeader className="pb-3 border-b border-slate-850">
              <CardTitle className="text-sm font-mono uppercase tracking-wider text-slate-300">
                Design Flow Checklist - {selectedProject.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="p-3 bg-slate-950 rounded-lg border border-slate-850">
                <span className="text-[10px] text-slate-500 font-mono block uppercase">Interactive Specification Document:</span>
                <span className="text-xs text-slate-200 mt-1 block font-medium">{selectedProject.spec}</span>
              </div>

              <div className="space-y-3.5">
                {designStages.map((stage, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    {getStageIcon(stage.status)}
                    <div className="flex-1">
                      <div className="flex justify-between text-xs mb-1 font-mono">
                        <span className="text-slate-300 text-xs font-bold">{stage.name}</span>
                        <span className="text-slate-400">{stage.progress}%</span>
                      </div>
                      <Progress value={stage.progress} className="h-1.5 bg-slate-950" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

        </div>

        {/* Right Aspect: Semiconductor AI Mentor Interactive Console (Col span 5) */}
        <div className="lg:col-span-5 space-y-6">
          <Card className="border-indigo-550/30 bg-gradient-to-b from-slate-900 to-indigo-950/20 shadow-xl">
            <CardHeader className="p-4 pb-2 border-b border-slate-850 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-sm font-mono tracking-wider text-indigo-400 uppercase flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> AI Hardware Mentor Console
                </CardTitle>
                <CardDescription className="text-xs text-slate-400">
                  Powered by Gemini 3.5. Expert in Verilog, UVM, and physical synthesis limits.
                </CardDescription>
              </div>
            </CardHeader>

            <CardContent className="p-4 space-y-4">
              {/* Mentor selection mode presets */}
              <div className="flex flex-wrap gap-1.5 bg-slate-950/80 p-1.5 rounded-lg border border-slate-850">
                {["RTL Coding", "Verification", "CDC Timing", "General Specs"].map((m) => (
                  <button
                    key={m}
                    onClick={() => setMentorMode(m)}
                    className={`text-[10px] py-1 px-2.5 rounded font-mono transition-all ${
                      mentorMode === m
                        ? "bg-indigo-600 text-white font-bold"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>

              {/* Chat timeline window */}
              <div className="h-72 bg-slate-950 border border-slate-850 rounded-lg p-3 overflow-y-auto space-y-3 font-mono text-[11px]">
                {aiReplies.map((msg, index) => (
                  <div
                    key={index}
                    className={`p-2.5 rounded-lg text-slate-200 border ${
                      msg.sender === "mentor"
                        ? "bg-slate-900/60 border-slate-800"
                        : "bg-indigo-950/35 border-indigo-500/15 ml-8"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1 text-[9px] text-slate-400">
                      <span className="font-bold uppercase tracking-wider text-indigo-400">
                        {msg.sender === "mentor" ? "🤖 AI Advisor" : "👨‍💻 John"}
                      </span>
                      <span>{msg.time}</span>
                    </div>
                    {/* Raw string block parsing and neat styling */}
                    <div className="whitespace-pre-wrap leading-relaxed select-text font-serif">
                      {msg.text}
                    </div>

                    {msg.sender === "mentor" && msg.text.includes("```") && (
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => copyToClipboard(msg.text)}
                        className="h-6 w-6 mt-2 text-slate-500 hover:text-white"
                        title="Copy code payload"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </Button>
                    )}
                  </div>
                ))}

                {isAiLoading && (
                  <div className="flex justify-center items-center gap-2 py-3 text-slate-400">
                    <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />
                    <span>Synthesizing mentor recommendations...</span>
                  </div>
                )}
              </div>

              {/* Preset clickable quick chips */}
              <div className="space-y-1.5">
                <span className="text-[10px] text-slate-500 font-mono block">QUICK PAIR PROGRAMMING CHIPS:</span>
                <div className="flex flex-col gap-1.5">
                  {presetPrompts.map((p, idx) => (
                    <button
                      key={idx}
                      onClick={() => askGeminiMentor(p.text)}
                      className="text-left text-[11px] p-2 bg-slate-950 rounded border border-slate-850/80 hover:border-indigo-600/50 hover:bg-slate-900 transition text-slate-300 font-mono"
                    >
                      💡 {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chat Input form */}
              <div className="flex gap-2 relative">
                <Input
                  placeholder="Ask advisor: e.g. Write a synchronizer with Verilog code..."
                  value={mentorInput}
                  onChange={(e) => setMentorInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !isAiLoading) {
                      askGeminiMentor(mentorInput);
                    }
                  }}
                  className="bg-slate-950 border-slate-850 text-xs focus-visible:ring-indigo-600 h-9 pr-14 text-slate-200"
                />
                <Button
                  onClick={() => askGeminiMentor(mentorInput)}
                  disabled={isAiLoading || !mentorInput.trim()}
                  className="bg-indigo-600 hover:bg-indigo-500 h-9 text-xs px-3 text-white"
                >
                  <Send className="w-3.5 h-3.5" />
                </Button>
              </div>

            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}
