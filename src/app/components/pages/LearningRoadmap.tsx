import { CheckCircle2, Circle, Lock, Play, Clock, Award } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

const roadmapModules = [
  {
    category: "Digital Design Fundamentals",
    progress: 100,
    modules: [
      {
        id: 1,
        title: "Boolean Algebra & Logic Gates",
        duration: "2 hours",
        status: "completed",
        score: 95,
      },
      {
        id: 2,
        title: "Combinational Logic Design",
        duration: "3 hours",
        status: "completed",
        score: 88,
      },
      {
        id: 3,
        title: "Sequential Logic & Flip-Flops",
        duration: "3.5 hours",
        status: "completed",
        score: 92,
      },
      {
        id: 4,
        title: "Finite State Machines",
        duration: "4 hours",
        status: "completed",
        score: 90,
      },
    ],
  },
  {
    category: "RTL Design",
    progress: 68,
    modules: [
      {
        id: 5,
        title: "Introduction to Verilog",
        duration: "3 hours",
        status: "completed",
        score: 94,
      },
      {
        id: 6,
        title: "Verilog Data Types & Operators",
        duration: "2.5 hours",
        status: "completed",
        score: 87,
      },
      {
        id: 7,
        title: "Behavioral Modeling",
        duration: "4 hours",
        status: "completed",
        score: 91,
      },
      {
        id: 8,
        title: "Sequential Logic in Verilog",
        duration: "3 hours",
        status: "in-progress",
        progress: 65,
      },
      {
        id: 9,
        title: "Testbench Writing Basics",
        duration: "3.5 hours",
        status: "locked",
      },
    ],
  },
  {
    category: "FPGA Design",
    progress: 34,
    modules: [
      {
        id: 10,
        title: "FPGA Architecture Overview",
        duration: "2 hours",
        status: "completed",
        score: 89,
      },
      {
        id: 11,
        title: "FPGA Design Flow",
        duration: "3 hours",
        status: "in-progress",
        progress: 40,
      },
      {
        id: 12,
        title: "Constraint File Creation",
        duration: "2.5 hours",
        status: "locked",
      },
      {
        id: 13,
        title: "FPGA Implementation",
        duration: "4 hours",
        status: "locked",
      },
    ],
  },
  {
    category: "ASIC Design Flow",
    progress: 15,
    modules: [
      {
        id: 14,
        title: "ASIC Design Overview",
        duration: "2 hours",
        status: "completed",
        score: 85,
      },
      {
        id: 15,
        title: "Synthesis Fundamentals",
        duration: "4 hours",
        status: "in-progress",
        progress: 25,
      },
      {
        id: 16,
        title: "Design Constraints",
        duration: "3 hours",
        status: "locked",
      },
      {
        id: 17,
        title: "Place & Route Basics",
        duration: "5 hours",
        status: "locked",
      },
    ],
  },
  {
    category: "Physical Design",
    progress: 0,
    modules: [
      {
        id: 18,
        title: "Floorplanning Concepts",
        duration: "3 hours",
        status: "locked",
      },
      {
        id: 19,
        title: "Power Planning",
        duration: "3.5 hours",
        status: "locked",
      },
      {
        id: 20,
        title: "Clock Tree Synthesis",
        duration: "4 hours",
        status: "locked",
      },
    ],
  },
  {
    category: "Timing Analysis",
    progress: 0,
    modules: [
      {
        id: 21,
        title: "Static Timing Analysis Basics",
        duration: "3 hours",
        status: "locked",
      },
      {
        id: 22,
        title: "Setup & Hold Time Analysis",
        duration: "4 hours",
        status: "locked",
      },
    ],
  },
  {
    category: "Verification & Testing",
    progress: 45,
    modules: [
      {
        id: 23,
        title: "Verification Fundamentals",
        duration: "2 hours",
        status: "completed",
        score: 93,
      },
      {
        id: 24,
        title: "SystemVerilog for Verification",
        duration: "5 hours",
        status: "in-progress",
        progress: 55,
      },
      {
        id: 25,
        title: "UVM Methodology",
        duration: "6 hours",
        status: "locked",
      },
    ],
  },
];

function ModuleCard({ module }: { module: any }) {
  return (
    <div
      className={`flex items-center gap-4 p-4 rounded-lg border transition-all ${
        module.status === "locked"
          ? "border-border bg-muted/30 opacity-60"
          : "border-border hover:border-primary/50 bg-card"
      }`}
    >
      <div className="flex-shrink-0">
        {module.status === "completed" ? (
          <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6 text-green-500" />
          </div>
        ) : module.status === "in-progress" ? (
          <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
            <Play className="w-6 h-6 text-blue-500" />
          </div>
        ) : (
          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
            <Lock className="w-5 h-5 text-muted-foreground" />
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="font-medium mb-1">{module.title}</h4>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {module.duration}
          </span>
          {module.status === "completed" && module.score && (
            <span className="flex items-center gap-1 text-green-600 font-medium">
              <Award className="w-3 h-3" />
              {module.score}%
            </span>
          )}
        </div>
        {module.status === "in-progress" && (
          <div className="mt-2">
            <Progress value={module.progress} className="h-1.5" />
          </div>
        )}
      </div>

      {module.status !== "locked" && (
        <Button
          variant={module.status === "completed" ? "outline" : "default"}
          size="sm"
        >
          {module.status === "completed" ? "Review" : "Continue"}
        </Button>
      )}
    </div>
  );
}

export function LearningRoadmap() {
  const overallProgress = 44;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Learning Roadmap</h1>
        <p className="text-muted-foreground">
          Track your progress through the complete chip design curriculum
        </p>
      </div>

      {/* Overall Progress */}
      <Card className="bg-gradient-to-br from-blue-600 to-purple-600 text-white border-0">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold mb-1">Overall Progress</h3>
              <p className="text-sm text-white/80">
                You've completed 18 out of 41 modules
              </p>
            </div>
            <div className="text-4xl font-bold">{overallProgress}%</div>
          </div>
          <Progress value={overallProgress} className="h-3 bg-white/20" />
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all">All Modules</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-6 mt-6">
          {roadmapModules.map((category, idx) => (
            <Card key={idx}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-xl font-semibold mb-1">
                      {category.category}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {category.modules.length} modules
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium">
                      {category.progress}%
                    </span>
                    <Progress
                      value={category.progress}
                      className="w-24 h-2"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  {category.modules.map((module) => (
                    <ModuleCard key={module.id} module={module} />
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="in-progress" className="space-y-4 mt-6">
          <Card>
            <CardContent className="p-6 space-y-3">
              {roadmapModules
                .flatMap((cat) => cat.modules)
                .filter((m) => m.status === "in-progress")
                .map((module) => (
                  <ModuleCard key={module.id} module={module} />
                ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="completed" className="space-y-4 mt-6">
          <Card>
            <CardContent className="p-6 space-y-3">
              {roadmapModules
                .flatMap((cat) => cat.modules)
                .filter((m) => m.status === "completed")
                .map((module) => (
                  <ModuleCard key={module.id} module={module} />
                ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="upcoming" className="space-y-4 mt-6">
          <Card>
            <CardContent className="p-6 space-y-3">
              {roadmapModules
                .flatMap((cat) => cat.modules)
                .filter((m) => m.status === "locked")
                .slice(0, 10)
                .map((module) => (
                  <ModuleCard key={module.id} module={module} />
                ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
