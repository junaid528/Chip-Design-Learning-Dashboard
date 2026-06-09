import { useState } from "react";
import {
  Play,
  BookOpen,
  Code,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  FileText,
  MessageSquare,
  Download,
} from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Textarea } from "../ui/textarea";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Label } from "../ui/label";

const lessons = [
  { id: 1, title: "Introduction to RTL Design", type: "video", completed: true },
  { id: 2, title: "Data Types in Verilog", type: "video", completed: true },
  { id: 3, title: "Operators & Expressions", type: "reading", completed: true },
  { id: 4, title: "Sequential Logic Design", type: "video", completed: false },
  { id: 5, title: "Practice Quiz", type: "quiz", completed: false },
  { id: 6, title: "Design a Counter", type: "lab", completed: false },
];

const quizQuestions = [
  {
    id: 1,
    question: "What is the primary purpose of RTL design in the ASIC flow?",
    options: [
      "Physical layout of the chip",
      "Register-level behavior description",
      "Packaging and testing",
      "Power supply design",
    ],
    correctAnswer: 1,
  },
  {
    id: 2,
    question: "Which statement is used for sequential logic in Verilog?",
    options: ["assign", "always @(*)", "always @(posedge clk)", "initial"],
    correctAnswer: 2,
  },
  {
    id: 3,
    question: "What does 'reg' keyword represent in Verilog?",
    options: [
      "Register hardware",
      "Variable that holds value",
      "RAM memory",
      "Flip-flop only",
    ],
    correctAnswer: 1,
  },
];

export function LearningModule() {
  const [currentLesson, setCurrentLesson] = useState(4);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});

  const progress = (lessons.filter((l) => l.completed).length / lessons.length) * 100;

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Sidebar - Lesson List */}
      <aside className="w-80 border-r border-border bg-card overflow-y-auto">
        <div className="p-6 border-b border-border">
          <h2 className="font-semibold text-lg mb-2">RTL Design with Verilog</h2>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>

        <div className="p-4 space-y-2">
          {lessons.map((lesson, idx) => (
            <button
              key={lesson.id}
              onClick={() => setCurrentLesson(lesson.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors ${
                currentLesson === lesson.id
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-accent"
              }`}
            >
              <div className="flex-shrink-0">
                {lesson.completed ? (
                  <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                ) : (
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      currentLesson === lesson.id
                        ? "border-primary-foreground"
                        : "border-muted-foreground"
                    }`}
                  >
                    <span className="text-xs">{idx + 1}</span>
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{lesson.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  {lesson.type === "video" && (
                    <Play className="w-3 h-3 opacity-70" />
                  )}
                  {lesson.type === "reading" && (
                    <BookOpen className="w-3 h-3 opacity-70" />
                  )}
                  {lesson.type === "quiz" && (
                    <CheckCircle2 className="w-3 h-3 opacity-70" />
                  )}
                  {lesson.type === "lab" && (
                    <Code className="w-3 h-3 opacity-70" />
                  )}
                  <span className="text-xs opacity-70 capitalize">
                    {lesson.type}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Content Header */}
        <div className="p-6 border-b border-border bg-card">
          <div className="flex items-center justify-between mb-2">
            <Badge variant="secondary">Lesson 4 of 6</Badge>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Resources
              </Button>
            </div>
          </div>
          <h1 className="text-2xl font-bold mb-1">Sequential Logic Design</h1>
          <p className="text-muted-foreground">
            Learn how to design and implement sequential circuits in Verilog
          </p>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto p-6">
            <Tabs defaultValue="content" className="w-full">
              <TabsList>
                <TabsTrigger value="content">Content</TabsTrigger>
                <TabsTrigger value="quiz">Practice Quiz</TabsTrigger>
                <TabsTrigger value="notes">Notes</TabsTrigger>
                <TabsTrigger value="discussion">Discussion</TabsTrigger>
              </TabsList>

              <TabsContent value="content" className="space-y-6 mt-6">
                {/* Video Player Placeholder */}
                <Card>
                  <CardContent className="p-0">
                    <div className="aspect-video bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg flex items-center justify-center relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center text-white">
                          <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-4">
                            <Play className="w-10 h-10 ml-1" />
                          </div>
                          <h3 className="text-xl font-semibold mb-2">
                            Sequential Logic Design
                          </h3>
                          <p className="text-sm text-white/70">Duration: 28:45</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Lesson Content */}
                <div className="prose prose-slate max-w-none">
                  <h2>Learning Objectives</h2>
                  <ul>
                    <li>Understand the difference between combinational and sequential logic</li>
                    <li>Learn how to model flip-flops and registers in Verilog</li>
                    <li>Implement synchronous and asynchronous resets</li>
                    <li>Design basic sequential circuits like counters and shift registers</li>
                  </ul>

                  <h2>Introduction</h2>
                  <p>
                    Sequential logic is a fundamental concept in digital design where the output
                    depends not only on current inputs but also on the previous state of the
                    circuit. This memory element is what enables us to build complex digital
                    systems like processors, memory controllers, and state machines.
                  </p>

                  <h2>Key Concepts</h2>
                  
                  <h3>1. Flip-Flops and Registers</h3>
                  <p>
                    Flip-flops are the basic building blocks of sequential circuits. In Verilog,
                    we use the <code>always @(posedge clk)</code> construct to model sequential
                    logic that responds to clock edges.
                  </p>

                  <Card className="bg-slate-900 text-slate-100 border-0 my-4">
                    <CardContent className="p-4 font-mono text-sm">
                      <pre className="text-slate-100 overflow-x-auto">
{`// D Flip-Flop with synchronous reset
always @(posedge clk) begin
  if (reset)
    q <= 1'b0;
  else
    q <= d;
end`}
                      </pre>
                    </CardContent>
                  </Card>

                  <h3>2. Clock and Reset Strategies</h3>
                  <p>
                    Understanding clock domains and reset strategies is crucial for robust design.
                    Synchronous resets are checked on clock edges, while asynchronous resets
                    act immediately.
                  </p>

                  <h3>3. Common Sequential Circuits</h3>
                  <ul>
                    <li><strong>Counters:</strong> Increment or decrement on each clock cycle</li>
                    <li><strong>Shift Registers:</strong> Move data left or right each cycle</li>
                    <li><strong>FSMs:</strong> Change states based on inputs and current state</li>
                  </ul>
                </div>
              </TabsContent>

              <TabsContent value="quiz" className="mt-6">
                <Card>
                  <CardContent className="p-6 space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Practice Quiz</h3>
                      <p className="text-sm text-muted-foreground">
                        Test your understanding of RTL design concepts
                      </p>
                    </div>

                    {quizQuestions.map((q, idx) => (
                      <div key={q.id} className="space-y-3">
                        <h4 className="font-medium">
                          {idx + 1}. {q.question}
                        </h4>
                        <RadioGroup
                          value={selectedAnswers[q.id]?.toString()}
                          onValueChange={(value) =>
                            setSelectedAnswers({ ...selectedAnswers, [q.id]: parseInt(value) })
                          }
                        >
                          {q.options.map((option, optIdx) => (
                            <div key={optIdx} className="flex items-center space-x-2">
                              <RadioGroupItem value={optIdx.toString()} id={`q${q.id}-${optIdx}`} />
                              <Label htmlFor={`q${q.id}-${optIdx}`} className="font-normal">
                                {option}
                              </Label>
                            </div>
                          ))}
                        </RadioGroup>
                      </div>
                    ))}

                    <Button className="w-full">Submit Answers</Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="notes" className="mt-6">
                <Card>
                  <CardContent className="p-6 space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Your Notes</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Take notes while learning to reinforce your understanding
                      </p>
                    </div>
                    <Textarea
                      placeholder="Write your notes here..."
                      className="min-h-[300px]"
                      defaultValue="Sequential logic key points:&#10;- Uses clock edges to trigger state changes&#10;- Always blocks with @(posedge clk) for flip-flops&#10;- Important to handle reset conditions properly"
                    />
                    <Button>Save Notes</Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="discussion" className="mt-6">
                <Card>
                  <CardContent className="p-6 space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Discussion</h3>
                      <p className="text-sm text-muted-foreground">
                        Ask questions and discuss with other learners
                      </p>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="p-4 rounded-lg bg-accent">
                        <div className="flex gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0">
                            JD
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-sm">John Doe</span>
                              <span className="text-xs text-muted-foreground">2 hours ago</span>
                            </div>
                            <p className="text-sm">
                              Great explanation! Can you provide more examples of asynchronous vs synchronous resets?
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 rounded-lg bg-accent">
                        <div className="flex gap-3">
                          <div className="w-8 h-8 rounded-full bg-purple-500 text-white flex items-center justify-center flex-shrink-0">
                            SC
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-sm">Dr. Sarah Chen</span>
                              <Badge variant="secondary" className="text-xs">Instructor</Badge>
                              <span className="text-xs text-muted-foreground">1 hour ago</span>
                            </div>
                            <p className="text-sm">
                              Good question! I'll add a supplementary video covering reset strategies in detail.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4">
                      <Textarea placeholder="Ask a question or share your thoughts..." />
                      <Button className="mt-3">Post Comment</Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Navigation Footer */}
        <div className="p-6 border-t border-border bg-card flex items-center justify-between">
          <Button variant="outline">
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous Lesson
          </Button>
          <Button>
            Next Lesson
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
