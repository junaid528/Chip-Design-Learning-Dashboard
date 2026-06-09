import {
  Play,
  Pause,
  RotateCw,
  Download,
  Settings,
  Activity,
  Zap,
  Clock,
  AlertTriangle,
  CheckCircle2,
  TrendingDown,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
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
} from "recharts";

const waveformData = [
  { time: 0, clk: 0, reset: 1, data_in: 0, data_out: 0 },
  { time: 10, clk: 1, reset: 1, data_in: 0, data_out: 0 },
  { time: 20, clk: 0, reset: 0, data_in: 5, data_out: 0 },
  { time: 30, clk: 1, reset: 0, data_in: 5, data_out: 5 },
  { time: 40, clk: 0, reset: 0, data_in: 12, data_out: 5 },
  { time: 50, clk: 1, reset: 0, data_in: 12, data_out: 12 },
  { time: 60, clk: 0, reset: 0, data_in: 8, data_out: 12 },
  { time: 70, clk: 1, reset: 0, data_in: 8, data_out: 8 },
  { time: 80, clk: 0, reset: 0, data_in: 15, data_out: 8 },
  { time: 90, clk: 1, reset: 0, data_in: 15, data_out: 15 },
];

const powerData = [
  { time: "0ns", dynamic: 12.5, static: 3.2, total: 15.7 },
  { time: "100ns", dynamic: 15.3, static: 3.2, total: 18.5 },
  { time: "200ns", dynamic: 18.2, static: 3.3, total: 21.5 },
  { time: "300ns", dynamic: 14.8, static: 3.2, total: 18.0 },
  { time: "400ns", dynamic: 16.5, static: 3.3, total: 19.8 },
  { time: "500ns", dynamic: 13.2, static: 3.2, total: 16.4 },
];

const timingData = [
  { path: "clk → Q[0]", setup: 0.25, hold: 0.15, slack: 1.2, status: "pass" },
  { path: "clk → Q[1]", setup: 0.28, hold: 0.12, slack: 0.95, status: "pass" },
  { path: "clk → Q[2]", setup: 0.32, hold: 0.18, slack: 0.75, status: "pass" },
  { path: "clk → Q[3]", setup: 0.35, hold: 0.14, slack: 0.52, status: "warning" },
  { path: "clk → out", setup: 0.42, hold: 0.20, slack: -0.15, status: "fail" },
];

const simulationLogs = [
  {
    time: "0ns",
    level: "info",
    message: "Simulation started",
  },
  {
    time: "0ns",
    level: "info",
    message: "Reset asserted",
  },
  {
    time: "25ns",
    level: "info",
    message: "Reset deasserted",
  },
  {
    time: "100ns",
    level: "success",
    message: "Test case 1: PASSED",
  },
  {
    time: "200ns",
    level: "success",
    message: "Test case 2: PASSED",
  },
  {
    time: "350ns",
    level: "warning",
    message: "Timing constraint near violation on path clk→Q[3]",
  },
  {
    time: "450ns",
    level: "error",
    message: "Setup time violation detected on path clk→out",
  },
  {
    time: "500ns",
    level: "info",
    message: "Simulation completed",
  },
];

export function SimulationDashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Circuit Simulation</h1>
          <p className="text-muted-foreground">
            Run simulations and analyze design performance
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Configure
          </Button>
          <Button>
            <Play className="w-4 h-4 mr-2" />
            Run Simulation
          </Button>
        </div>
      </div>

      {/* Simulation Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Status</p>
                <p className="text-xl font-bold text-green-600">Completed</p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Runtime</p>
                <p className="text-xl font-bold">2.3s</p>
              </div>
              <Clock className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Avg Power</p>
                <p className="text-xl font-bold">18.2mW</p>
              </div>
              <Zap className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Errors</p>
                <p className="text-xl font-bold text-red-600">1</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Waveforms and Analysis */}
        <div className="lg:col-span-2 space-y-6">
          {/* Waveform Viewer */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Waveform Viewer</CardTitle>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm">
                  <RotateCw className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Button size="sm">
                    <Play className="w-3 h-3 mr-1" />
                    Run
                  </Button>
                  <Button size="sm" variant="outline">
                    <Pause className="w-3 h-3 mr-1" />
                    Pause
                  </Button>
                  <Button size="sm" variant="outline">
                    <RotateCw className="w-3 h-3 mr-1" />
                    Reset
                  </Button>
                  <div className="flex-1" />
                  <Badge variant="outline">Time: 100ns</Badge>
                </div>

                <div className="h-[300px] bg-slate-900 rounded-lg p-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={waveformData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis
                        dataKey="time"
                        stroke="#9ca3af"
                        label={{ value: "Time (ns)", position: "insideBottom", offset: -5 }}
                      />
                      <YAxis stroke="#9ca3af" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#1f2937",
                          border: "1px solid #374151",
                          borderRadius: "8px",
                        }}
                      />
                      <Legend />
                      <Line
                        type="stepAfter"
                        dataKey="clk"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        dot={false}
                      />
                      <Line
                        type="stepAfter"
                        dataKey="reset"
                        stroke="#ef4444"
                        strokeWidth={2}
                        dot={false}
                      />
                      <Line
                        type="stepAfter"
                        dataKey="data_in"
                        stroke="#10b981"
                        strokeWidth={2}
                        dot={false}
                      />
                      <Line
                        type="stepAfter"
                        dataKey="data_out"
                        stroke="#f59e0b"
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded" />
                    <span>clk</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded" />
                    <span>reset</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded" />
                    <span>data_in[3:0]</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-orange-500 rounded" />
                    <span>data_out[3:0]</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Analysis Tabs */}
          <Card>
            <CardHeader>
              <CardTitle>Analysis Results</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="power" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="power">Power</TabsTrigger>
                  <TabsTrigger value="timing">Timing</TabsTrigger>
                  <TabsTrigger value="coverage">Coverage</TabsTrigger>
                </TabsList>

                <TabsContent value="power" className="space-y-4 mt-4">
                  <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={powerData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" />
                        <YAxis label={{ value: "Power (mW)", angle: -90, position: "insideLeft" }} />
                        <Tooltip />
                        <Legend />
                        <Area
                          type="monotone"
                          dataKey="dynamic"
                          stackId="1"
                          stroke="#3b82f6"
                          fill="#3b82f6"
                        />
                        <Area
                          type="monotone"
                          dataKey="static"
                          stackId="1"
                          stroke="#10b981"
                          fill="#10b981"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-3 rounded-lg bg-accent">
                      <p className="text-sm text-muted-foreground mb-1">Dynamic</p>
                      <p className="text-xl font-bold text-blue-600">15.2mW</p>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-accent">
                      <p className="text-sm text-muted-foreground mb-1">Static</p>
                      <p className="text-xl font-bold text-green-600">3.2mW</p>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-accent">
                      <p className="text-sm text-muted-foreground mb-1">Total Avg</p>
                      <p className="text-xl font-bold">18.4mW</p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="timing" className="mt-4">
                  <div className="space-y-3">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left p-2">Path</th>
                            <th className="text-right p-2">Setup (ns)</th>
                            <th className="text-right p-2">Hold (ns)</th>
                            <th className="text-right p-2">Slack (ns)</th>
                            <th className="text-center p-2">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {timingData.map((item, idx) => (
                            <tr key={idx} className="border-b border-border">
                              <td className="p-2 font-mono text-xs">{item.path}</td>
                              <td className="text-right p-2">{item.setup}</td>
                              <td className="text-right p-2">{item.hold}</td>
                              <td className="text-right p-2">{item.slack}</td>
                              <td className="text-center p-2">
                                <Badge
                                  variant={
                                    item.status === "pass"
                                      ? "default"
                                      : item.status === "warning"
                                      ? "secondary"
                                      : "destructive"
                                  }
                                >
                                  {item.status}
                                </Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="coverage" className="mt-4">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Line Coverage</span>
                        <span className="text-sm font-medium">94.5%</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-green-500" style={{ width: "94.5%" }} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Branch Coverage</span>
                        <span className="text-sm font-medium">87.2%</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500" style={{ width: "87.2%" }} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Toggle Coverage</span>
                        <span className="text-sm font-medium">91.8%</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-purple-500" style={{ width: "91.8%" }} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">FSM Coverage</span>
                        <span className="text-sm font-medium">100%</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-green-500" style={{ width: "100%" }} />
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Logs and Controls */}
        <div className="space-y-6">
          {/* Simulation Controls */}
          <Card>
            <CardHeader>
              <CardTitle>Simulation Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Design File</label>
                <div className="p-2 rounded bg-accent text-sm font-mono">
                  alu_design.v
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Testbench</label>
                <div className="p-2 rounded bg-accent text-sm font-mono">
                  alu_tb.v
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Simulator</label>
                <div className="p-2 rounded bg-accent text-sm">
                  ModelSim DE 2021.3
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Duration</label>
                <div className="p-2 rounded bg-accent text-sm">
                  1000 ns
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Simulation Logs */}
          <Card>
            <CardHeader>
              <CardTitle>Simulation Log</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-[400px] overflow-y-auto">
                {simulationLogs.map((log, idx) => (
                  <div
                    key={idx}
                    className={`p-2 rounded text-xs font-mono ${
                      log.level === "error"
                        ? "bg-red-500/10 text-red-600"
                        : log.level === "warning"
                        ? "bg-yellow-500/10 text-yellow-600"
                        : log.level === "success"
                        ? "bg-green-500/10 text-green-600"
                        : "bg-accent"
                    }`}
                  >
                    <span className="text-muted-foreground">[{log.time}]</span>{" "}
                    {log.message}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
