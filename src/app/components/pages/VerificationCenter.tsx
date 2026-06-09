import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Clock,
  Play,
  FileText,
  Bug,
  Target,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";

const testCases = [
  {
    id: "TC001",
    name: "Reset Functionality",
    status: "passed",
    duration: "0.12s",
    coverage: 98,
  },
  {
    id: "TC002",
    name: "Basic Arithmetic Operations",
    status: "passed",
    duration: "0.24s",
    coverage: 95,
  },
  {
    id: "TC003",
    name: "Edge Case - Overflow",
    status: "passed",
    duration: "0.18s",
    coverage: 92,
  },
  {
    id: "TC004",
    name: "Timing Constraints",
    status: "warning",
    duration: "0.31s",
    coverage: 88,
  },
  {
    id: "TC005",
    name: "Power State Transitions",
    status: "failed",
    duration: "0.15s",
    coverage: 45,
  },
  {
    id: "TC006",
    name: "Corner Case Analysis",
    status: "running",
    duration: "-",
    coverage: 0,
  },
];

const bugTracker = [
  {
    id: "BUG-101",
    title: "Setup time violation in ALU output path",
    severity: "high",
    status: "open",
    assignee: "Sarah Chen",
    created: "2 days ago",
  },
  {
    id: "BUG-98",
    title: "Incorrect handling of reset during operation",
    severity: "medium",
    status: "in-progress",
    assignee: "You",
    created: "4 days ago",
  },
  {
    id: "BUG-95",
    title: "Coverage gap in FSM state transitions",
    severity: "low",
    status: "resolved",
    assignee: "Mike Johnson",
    created: "1 week ago",
  },
  {
    id: "BUG-92",
    title: "Waveform mismatch in test case 12",
    severity: "high",
    status: "resolved",
    assignee: "You",
    created: "2 weeks ago",
  },
];

const coverageMetrics = [
  { category: "Line Coverage", value: 94.5, target: 95, status: "warning" },
  { category: "Branch Coverage", value: 87.2, target: 90, status: "warning" },
  { category: "Toggle Coverage", value: 91.8, target: 85, status: "pass" },
  { category: "FSM Coverage", value: 100, target: 100, status: "pass" },
  { category: "Assertion Coverage", value: 96.3, target: 95, status: "pass" },
];

const verificationChecklist = [
  { item: "Design specification review", status: "completed" },
  { item: "Verification plan created", status: "completed" },
  { item: "Testbench development", status: "completed" },
  { item: "Functional coverage setup", status: "completed" },
  { item: "Basic test cases execution", status: "completed" },
  { item: "Edge case testing", status: "in-progress" },
  { item: "Regression testing", status: "pending" },
  { item: "Code coverage analysis", status: "in-progress" },
  { item: "Timing verification", status: "pending" },
  { item: "Final sign-off", status: "pending" },
];

export function VerificationCenter() {
  const totalTests = testCases.length;
  const passedTests = testCases.filter((t) => t.status === "passed").length;
  const failedTests = testCases.filter((t) => t.status === "failed").length;
  const warningTests = testCases.filter((t) => t.status === "warning").length;
  const overallCoverage = 89.7;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Verification Center</h1>
          <p className="text-muted-foreground">
            Track verification progress and validation status
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <FileText className="w-4 h-4 mr-2" />
            Generate Report
          </Button>
          <Button>
            <Play className="w-4 h-4 mr-2" />
            Run All Tests
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Tests</p>
                <p className="text-2xl font-bold">{totalTests}</p>
              </div>
              <ShieldCheck className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Passed</p>
                <p className="text-2xl font-bold text-green-600">{passedTests}</p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Failed</p>
                <p className="text-2xl font-bold text-red-600">{failedTests}</p>
              </div>
              <XCircle className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Warnings</p>
                <p className="text-2xl font-bold text-yellow-600">{warningTests}</p>
              </div>
              <AlertCircle className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Coverage</p>
                <p className="text-2xl font-bold">{overallCoverage}%</p>
              </div>
              <Target className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Test Cases and Coverage */}
        <div className="lg:col-span-2 space-y-6">
          {/* Test Cases */}
          <Card>
            <CardHeader>
              <CardTitle>Test Case Status</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Test Name</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Coverage</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {testCases.map((test) => (
                    <TableRow key={test.id}>
                      <TableCell className="font-mono text-sm">{test.id}</TableCell>
                      <TableCell>{test.name}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            test.status === "passed"
                              ? "default"
                              : test.status === "failed"
                              ? "destructive"
                              : test.status === "warning"
                              ? "secondary"
                              : "outline"
                          }
                        >
                          {test.status === "passed" && (
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                          )}
                          {test.status === "failed" && (
                            <XCircle className="w-3 h-3 mr-1" />
                          )}
                          {test.status === "warning" && (
                            <AlertCircle className="w-3 h-3 mr-1" />
                          )}
                          {test.status === "running" && (
                            <Clock className="w-3 h-3 mr-1 animate-spin" />
                          )}
                          {test.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">{test.duration}</TableCell>
                      <TableCell>
                        {test.coverage > 0 && (
                          <div className="flex items-center gap-2">
                            <Progress value={test.coverage} className="w-16 h-2" />
                            <span className="text-sm">{test.coverage}%</span>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm">
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Coverage Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>Coverage Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {coverageMetrics.map((metric, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{metric.category}</span>
                      {metric.status === "pass" ? (
                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-yellow-500" />
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="font-medium">{metric.value}%</span>
                      <span className="text-muted-foreground">
                        / {metric.target}%
                      </span>
                    </div>
                  </div>
                  <div className="relative">
                    <Progress value={metric.value} className="h-2" />
                    <div
                      className="absolute top-0 h-2 w-0.5 bg-foreground/40"
                      style={{ left: `${metric.target}%` }}
                    />
                  </div>
                </div>
              ))}

              <div className="pt-4 border-t border-border">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Overall Coverage</span>
                  <span className="text-2xl font-bold">{overallCoverage}%</span>
                </div>
                <Progress value={overallCoverage} className="h-3 mt-2" />
              </div>
            </CardContent>
          </Card>

          {/* Bug Tracker */}
          <Card>
            <CardHeader>
              <CardTitle>Bug Tracking</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {bugTracker.map((bug) => (
                  <div
                    key={bug.id}
                    className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Bug className="w-4 h-4 text-muted-foreground" />
                        <span className="font-mono text-sm text-muted-foreground">
                          {bug.id}
                        </span>
                        <Badge
                          variant={
                            bug.severity === "high"
                              ? "destructive"
                              : bug.severity === "medium"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {bug.severity}
                        </Badge>
                      </div>
                      <Badge
                        variant={
                          bug.status === "resolved"
                            ? "default"
                            : bug.status === "in-progress"
                            ? "secondary"
                            : "outline"
                        }
                      >
                        {bug.status}
                      </Badge>
                    </div>
                    <h4 className="font-medium mb-2">{bug.title}</h4>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>Assigned to {bug.assignee}</span>
                      <span>•</span>
                      <span>{bug.created}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Checklist and Summary */}
        <div className="space-y-6">
          {/* Verification Checklist */}
          <Card>
            <CardHeader>
              <CardTitle>Verification Checklist</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {verificationChecklist.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    {item.status === "completed" ? (
                      <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                        <CheckCircle2 className="w-3 h-3 text-white" />
                      </div>
                    ) : item.status === "in-progress" ? (
                      <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
                        <Clock className="w-3 h-3 text-white" />
                      </div>
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p
                      className={`text-sm ${
                        item.status === "completed"
                          ? "line-through text-muted-foreground"
                          : ""
                      }`}
                    >
                      {item.item}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Validation Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Validation Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Design</span>
                  <span className="font-medium">8-bit ALU</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Designer</span>
                  <span className="font-medium">Alex Kumar</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Reviewer</span>
                  <span className="font-medium">Sarah Chen</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Last Updated</span>
                  <span className="font-medium">2 hours ago</span>
                </div>
              </div>

              <div className="pt-4 border-t border-border space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Completion Status</span>
                  <span className="text-sm font-medium">78%</span>
                </div>
                <Progress value={78} className="h-2" />
              </div>

              <div className="pt-4 border-t border-border">
                <Button className="w-full">Download Report</Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Play className="w-4 h-4 mr-2" />
                Run Failed Tests
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Bug className="w-4 h-4 mr-2" />
                Create Bug Report
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <FileText className="w-4 h-4 mr-2" />
                Export Coverage
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
