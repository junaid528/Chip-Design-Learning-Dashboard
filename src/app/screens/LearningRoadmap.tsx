import { useState } from "react";
import { CheckCircle2, Circle, Lock, PlayCircle, BookOpen, Clock, Award } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

const roadmapModules = [
  {
    id: 1,
    title: "Digital Design Fundamentals",
    status: "completed",
    progress: 100,
    lessons: 12,
    duration: "8 hours",
    description: "Boolean algebra, logic gates, combinational and sequential circuits",
    topics: ["Boolean Algebra", "Logic Gates", "Combinational Logic", "Sequential Circuits"],
  },
  {
    id: 2,
    title: "RTL Design Basics",
    status: "in-progress",
    progress: 65,
    lessons: 15,
    duration: "12 hours",
    description: "Register Transfer Level design concepts and coding practices",
    topics: ["RTL Methodology", "Blocking vs Non-blocking", "Finite State Machines", "Timing"],
  },
  {
    id: 3,
    title: "Verilog HDL",
    status: "in-progress",
    progress: 42,
    lessons: 18,
    duration: "15 hours",
    description: "Complete Verilog language syntax and practical applications",
    topics: ["Syntax & Operators", "Modules & Ports", "Procedural Blocks", "Test Benches"],
  },
  {
    id: 4,
    title: "SystemVerilog",
    status: "locked",
    progress: 0,
    lessons: 20,
    duration: "18 hours",
    description: "Advanced SystemVerilog features for design and verification",
    topics: ["Classes & OOP", "Interfaces", "Assertions", "Coverage"],
  },
  {
    id: 5,
    title: "FPGA Design",
    status: "locked",
    progress: 0,
    lessons: 16,
    duration: "14 hours",
    description: "FPGA architecture, tools, and implementation strategies",
    topics: ["FPGA Architecture", "Design Flow", "Constraints", "IP Integration"],
  },
  {
    id: 6,
    title: "ASIC Design Flow",
    status: "locked",
    progress: 0,
    lessons: 22,
    duration: "20 hours",
    description: "Complete ASIC design process from RTL to GDSII",
    topics: ["Synthesis", "DFT", "Place & Route", "Signoff"],
  },
  {
    id: 7,
    title: "Physical Design",
    status: "locked",
    progress: 0,
    lessons: 24,
    duration: "22 hours",
    description: "Floor planning, placement, CTS, routing, and timing closure",
    topics: ["Floorplanning", "Placement", "CTS", "Routing", "Timing Closure"],
  },
  {
    id: 8,
    title: "Timing Analysis",
    status: "locked",
    progress: 0,
    lessons: 14,
    duration: "12 hours",
    description: "Static timing analysis and timing closure techniques",
    topics: ["Setup & Hold", "Clock Domain Crossing", "Timing Constraints", "STA Tools"],
  },
  {
    id: 9,
    title: "Design Verification",
    status: "locked",
    progress: 0,
    lessons: 26,
    duration: "24 hours",
    description: "UVM, formal verification, and advanced verification methodologies",
    topics: ["UVM Basics", "Testbench Architecture", "Coverage", "Assertions"],
  },
];

const skillCategories = [
  {
    name: "Digital Design",
    completed: 3,
    total: 4,
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "HDL Programming",
    completed: 2,
    total: 5,
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "ASIC/FPGA",
    completed: 0,
    total: 6,
    color: "from-green-500 to-emerald-500",
  },
  {
    name: "Verification",
    completed: 0,
    total: 3,
    color: "from-orange-500 to-red-500",
  },
];

export default function LearningRoadmap() {
  const [selectedModule, setSelectedModule] = useState<number | null>(null);

  const getStatusIcon = (status: string) => {
    if (status === "completed") return <CheckCircle2 className="w-5 h-5 text-green-500" />;
    if (status === "in-progress") return <PlayCircle className="w-5 h-5 text-primary" />;
    return <Lock className="w-5 h-5 text-muted-foreground" />;
  };

  const getStatusBadge = (status: string) => {
    if (status === "completed") return <Badge className="bg-green-500">Completed</Badge>;
    if (status === "in-progress") return <Badge className="bg-primary">In Progress</Badge>;
    return <Badge variant="secondary">Locked</Badge>;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Learning Roadmap</h1>
        <p className="text-muted-foreground">
          Your personalized path to becoming a chip design expert
        </p>
      </div>

      {/* Overall Progress */}
      <Card className="bg-gradient-to-br from-primary/5 to-blue-500/5 border-primary/20">
        <CardContent className="p-6">
          <div className="grid md:grid-cols-4 gap-6">
            <div>
              <div className="text-sm text-muted-foreground mb-1">Overall Progress</div>
              <div className="text-3xl font-bold">23%</div>
              <Progress value={23} className="mt-2" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Modules Completed</div>
              <div className="text-3xl font-bold">1/9</div>
              <p className="text-xs text-muted-foreground mt-1">8 remaining</p>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Total Learning Time</div>
              <div className="text-3xl font-bold">127h</div>
              <p className="text-xs text-muted-foreground mt-1">of 145 hours</p>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Current Streak</div>
              <div className="text-3xl font-bold">15 days</div>
              <p className="text-xs text-muted-foreground mt-1">Personal best!</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="roadmap" className="space-y-6">
        <TabsList>
          <TabsTrigger value="roadmap">Learning Path</TabsTrigger>
          <TabsTrigger value="skills">Skills Overview</TabsTrigger>
        </TabsList>

        <TabsContent value="roadmap" className="space-y-6">
          {/* Roadmap Modules */}
          <div className="grid lg:grid-cols-2 gap-6">
            {roadmapModules.map((module, index) => (
              <Card
                key={module.id}
                className={`cursor-pointer transition-all ${
                  selectedModule === module.id
                    ? "ring-2 ring-primary"
                    : "hover:border-primary/50"
                } ${module.status === "locked" ? "opacity-60" : ""}`}
                onClick={() => setSelectedModule(module.id)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        {getStatusIcon(module.status)}
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">
                          Module {index + 1}
                        </div>
                        <CardTitle className="text-lg">{module.title}</CardTitle>
                      </div>
                    </div>
                    {getStatusBadge(module.status)}
                  </div>
                  <CardDescription>{module.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {module.status !== "locked" && (
                    <div>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">{module.progress}%</span>
                      </div>
                      <Progress value={module.progress} />
                    </div>
                  )}

                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <BookOpen className="w-4 h-4" />
                      {module.lessons} lessons
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {module.duration}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {module.topics.slice(0, 3).map((topic, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {topic}
                      </Badge>
                    ))}
                    {module.topics.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{module.topics.length - 3} more
                      </Badge>
                    )}
                  </div>

                  {module.status !== "locked" && (
                    <Button className="w-full gap-2">
                      {module.status === "completed" ? "Review Module" : "Continue Learning"}
                      <PlayCircle className="w-4 h-4" />
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="skills" className="space-y-6">
          {/* Skills Overview */}
          <div className="grid md:grid-cols-2 gap-6">
            {skillCategories.map((category, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>{category.name}</CardTitle>
                  <CardDescription>
                    {category.completed} of {category.total} skills mastered
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <Progress
                      value={(category.completed / category.total) * 100}
                      className="h-3"
                    />
                  </div>
                  <div className={`p-4 rounded-lg bg-gradient-to-br ${category.color} bg-opacity-10`}>
                    <div className="text-4xl font-bold mb-1">
                      {Math.round((category.completed / category.total) * 100)}%
                    </div>
                    <div className="text-sm font-medium">Completion Rate</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Achievements */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" />
                Recent Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { name: "RTL Master", desc: "Complete RTL Design module", unlocked: true },
                  { name: "Verilog Pro", desc: "Write 100 Verilog modules", unlocked: true },
                  { name: "Fast Learner", desc: "15-day learning streak", unlocked: true },
                  { name: "FPGA Expert", desc: "Complete FPGA module", unlocked: false },
                  { name: "Verification Guru", desc: "Master UVM basics", unlocked: false },
                  { name: "Timing Ninja", desc: "Close 50 timing violations", unlocked: false },
                ].map((achievement, i) => (
                  <div
                    key={i}
                    className={`p-4 rounded-lg border ${
                      achievement.unlocked
                        ? "bg-primary/5 border-primary/20"
                        : "bg-muted/50 border-border opacity-60"
                    }`}
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                      <Award
                        className={`w-6 h-6 ${
                          achievement.unlocked ? "text-primary" : "text-muted-foreground"
                        }`}
                      />
                    </div>
                    <div className="font-semibold mb-1">{achievement.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {achievement.desc}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
