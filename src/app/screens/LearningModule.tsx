import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import {
  PlayCircle,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  FileText,
  Code,
  MessageSquare,
  Star,
  Clock,
  Download,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Separator } from "../components/ui/separator";
import { Badge } from "../components/ui/badge";
import { Textarea } from "../components/ui/textarea";

const lessons = [
  { id: 1, title: "Introduction to RTL Design", duration: "15 min", completed: true },
  { id: 2, title: "RTL Coding Guidelines", duration: "20 min", completed: true },
  { id: 3, title: "State Machine Design", duration: "25 min", completed: true },
  { id: 4, title: "State Machine Optimization", duration: "30 min", completed: false },
  { id: 5, title: "Pipelining Techniques", duration: "35 min", completed: false },
  { id: 6, title: "Clock Domain Crossing", duration: "40 min", completed: false },
];

const quizQuestions = [
  {
    id: 1,
    question: "What is the main advantage of using one-hot encoding for state machines?",
    options: [
      "Reduces number of states",
      "Faster state transitions",
      "Lower power consumption",
      "Easier debugging",
    ],
    correct: 1,
  },
  {
    id: 2,
    question: "Which blocking statement should be used in sequential logic?",
    options: ["Always use =", "Always use <=", "Either can be used", "Neither should be used"],
    correct: 1,
  },
];

export default function LearningModule() {
  const { moduleId } = useParams();
  const navigate = useNavigate();
  const [currentLesson, setCurrentLesson] = useState(4);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
  const [notes, setNotes] = useState("");

  const currentLessonData = lessons.find((l) => l.id === currentLesson);

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Sidebar - Lessons List */}
      <aside className="w-80 border-r border-border bg-card overflow-y-auto">
        <div className="p-4 border-b border-border">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/app/roadmap")}
            className="gap-2 mb-3"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Roadmap
          </Button>
          <h2 className="font-bold text-lg mb-1">Advanced RTL Design</h2>
          <p className="text-sm text-muted-foreground mb-3">
            Master state machine optimization
          </p>
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-muted-foreground">Course Progress</span>
              <span className="font-medium">50%</span>
            </div>
            <Progress value={50} />
          </div>
        </div>

        <div className="p-4 space-y-2">
          <div className="text-sm font-medium text-muted-foreground mb-3">Lessons</div>
          {lessons.map((lesson, index) => (
            <button
              key={lesson.id}
              onClick={() => setCurrentLesson(lesson.id)}
              className={`w-full text-left p-3 rounded-lg transition-colors ${
                currentLesson === lesson.id
                  ? "bg-primary text-primary-foreground"
                  : lesson.completed
                  ? "bg-muted hover:bg-accent"
                  : "hover:bg-accent"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0">
                  {lesson.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border-2 border-current flex items-center justify-center text-xs">
                      {index + 1}
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm mb-1 line-clamp-2">
                    {lesson.title}
                  </div>
                  <div className="text-xs opacity-80">{lesson.duration}</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Lesson Header */}
        <div className="p-6 border-b border-border bg-card">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <span>Lesson {currentLesson}</span>
                <ChevronRight className="w-4 h-4" />
                <span>Module 2</span>
              </div>
              <h1 className="text-2xl font-bold mb-1">
                {currentLessonData?.title}
              </h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {currentLessonData?.duration}
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  4.8 Rating
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="w-4 h-4" />
                Resources
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => currentLesson > 1 && setCurrentLesson(currentLesson - 1)}
                disabled={currentLesson === 1}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                onClick={() =>
                  currentLesson < lessons.length && setCurrentLesson(currentLesson + 1)
                }
                disabled={currentLesson === lessons.length}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Lesson Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <Tabs defaultValue="video" className="space-y-6">
            <TabsList>
              <TabsTrigger value="video" className="gap-2">
                <PlayCircle className="w-4 h-4" />
                Video Lesson
              </TabsTrigger>
              <TabsTrigger value="reading" className="gap-2">
                <FileText className="w-4 h-4" />
                Reading Material
              </TabsTrigger>
              <TabsTrigger value="code" className="gap-2">
                <Code className="w-4 h-4" />
                Code Examples
              </TabsTrigger>
              <TabsTrigger value="quiz" className="gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Practice Quiz
              </TabsTrigger>
              <TabsTrigger value="notes" className="gap-2">
                <MessageSquare className="w-4 h-4" />
                My Notes
              </TabsTrigger>
            </TabsList>

            <TabsContent value="video" className="space-y-4">
              <Card>
                <CardContent className="p-0">
                  <div className="aspect-video bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                        <PlayCircle className="w-10 h-10" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">
                        Video Lesson: State Machine Optimization
                      </h3>
                      <p className="text-white/80">Duration: 30 minutes</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Key Takeaways</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    "One-hot encoding provides faster decode logic at the cost of more flip-flops",
                    "State machine optimization depends on the target technology",
                    "Always consider the trade-off between area and performance",
                    "Use proper coding style to enable synthesis tool optimizations",
                  ].map((point, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <p className="text-sm">{point}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reading" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>State Machine Optimization Techniques</CardTitle>
                  <CardDescription>
                    Learn how to optimize FSMs for better performance and area
                  </CardDescription>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">1. State Encoding Strategies</h3>
                    <p className="text-muted-foreground">
                      State encoding is crucial for FSM performance. The three main encoding
                      styles are binary, one-hot, and gray code. Each has specific advantages
                      depending on your design requirements.
                    </p>
                  </div>

                  <div className="bg-muted p-4 rounded-lg">
                    <h4 className="font-semibold mb-2">One-Hot Encoding</h4>
                    <p className="text-sm text-muted-foreground">
                      In one-hot encoding, each state is represented by a single bit. This
                      approach simplifies next-state logic but requires more flip-flops.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">2. State Minimization</h3>
                    <p className="text-muted-foreground">
                      Reducing the number of states in your FSM can significantly improve
                      both area and performance. Look for equivalent states and merge them.
                    </p>
                  </div>

                  <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg">
                    <div className="flex items-start gap-2">
                      <BookOpen className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">Best Practice</h4>
                        <p className="text-sm text-muted-foreground">
                          Always document your state encoding choice and the reasoning
                          behind it. This helps with future maintenance and optimization.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="code" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Optimized State Machine Example</CardTitle>
                  <CardDescription>
                    One-hot encoded FSM in SystemVerilog
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-slate-950 text-slate-50 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                    <pre className="text-green-400">// One-hot encoded state machine</pre>
                    <pre><span className="text-purple-400">module</span> <span className="text-blue-400">fsm_onehot</span> (</pre>
                    <pre>  <span className="text-purple-400">input</span>  logic clk, rst_n,</pre>
                    <pre>  <span className="text-purple-400">input</span>  logic start, done,</pre>
                    <pre>  <span className="text-purple-400">output</span> logic [3:0] state_out</pre>
                    <pre>);</pre>
                    <pre></pre>
                    <pre className="text-green-400">  // State encoding</pre>
                    <pre>  <span className="text-purple-400">typedef</span> <span className="text-purple-400">enum</span> logic [3:0] {'{'}</pre>
                    <pre>    IDLE  = 4'b0001,</pre>
                    <pre>    LOAD  = 4'b0010,</pre>
                    <pre>    EXEC  = 4'b0100,</pre>
                    <pre>    FINISH = 4'b1000</pre>
                    <pre>  {'}'} state_t;</pre>
                    <pre></pre>
                    <pre>  state_t current_state, next_state;</pre>
                    <pre></pre>
                    <pre className="text-green-400">  // State register</pre>
                    <pre>  <span className="text-purple-400">always_ff</span> @(<span className="text-purple-400">posedge</span> clk <span className="text-purple-400">or</span> <span className="text-purple-400">negedge</span> rst_n)</pre>
                    <pre>    <span className="text-purple-400">if</span> (!rst_n) current_state {'<='} IDLE;</pre>
                    <pre>    <span className="text-purple-400">else</span> current_state {'<='} next_state;</pre>
                    <pre></pre>
                    <pre className="text-green-400">  // Next state logic (simplified)</pre>
                    <pre>  <span className="text-purple-400">always_comb</span> begin</pre>
                    <pre>    next_state = current_state;</pre>
                    <pre>    <span className="text-purple-400">case</span> (current_state)</pre>
                    <pre>      IDLE:   <span className="text-purple-400">if</span> (start) next_state = LOAD;</pre>
                    <pre>      LOAD:   next_state = EXEC;</pre>
                    <pre>      EXEC:   <span className="text-purple-400">if</span> (done) next_state = FINISH;</pre>
                    <pre>      FINISH: next_state = IDLE;</pre>
                    <pre>    <span className="text-purple-400">endcase</span></pre>
                    <pre>  <span className="text-purple-400">end</span></pre>
                    <pre></pre>
                    <pre>  <span className="text-purple-400">assign</span> state_out = current_state;</pre>
                    <pre></pre>
                    <pre><span className="text-purple-400">endmodule</span></pre>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Try It Yourself</CardTitle>
                  <CardDescription>
                    Modify the code to add a new state
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="gap-2">
                    <Code className="w-4 h-4" />
                    Open in Code Editor
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="quiz" className="space-y-4">
              {quizQuestions.map((q, index) => (
                <Card key={q.id}>
                  <CardHeader>
                    <CardTitle className="text-base">
                      Question {index + 1}: {q.question}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {q.options.map((option, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedAnswers({ ...selectedAnswers, [q.id]: i })}
                        className={`w-full text-left p-3 rounded-lg border-2 transition-colors ${
                          selectedAnswers[q.id] === i
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            selectedAnswers[q.id] === i ? "border-primary bg-primary" : "border-border"
                          }`}>
                            {selectedAnswers[q.id] === i && (
                              <CheckCircle2 className="w-3 h-3 text-primary-foreground" />
                            )}
                          </div>
                          <span>{option}</span>
                        </div>
                      </button>
                    ))}
                  </CardContent>
                </Card>
              ))}

              <Button className="w-full gap-2">
                Submit Quiz
                <CheckCircle2 className="w-4 h-4" />
              </Button>
            </TabsContent>

            <TabsContent value="notes">
              <Card>
                <CardHeader>
                  <CardTitle>My Notes</CardTitle>
                  <CardDescription>
                    Take notes while learning. Your notes are saved automatically.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Textarea
                    placeholder="Write your notes here..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="min-h-[400px] font-mono"
                  />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Bottom Action Bar */}
        <div className="p-4 border-t border-border bg-card flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => currentLesson > 1 && setCurrentLesson(currentLesson - 1)}
            disabled={currentLesson === 1}
            className="gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous Lesson
          </Button>
          <div className="text-sm text-muted-foreground">
            Lesson {currentLesson} of {lessons.length}
          </div>
          <Button
            onClick={() => {
              if (currentLesson < lessons.length) {
                setCurrentLesson(currentLesson + 1);
              }
            }}
            disabled={currentLesson === lessons.length}
            className="gap-2"
          >
            {currentLesson === lessons.length ? "Complete Course" : "Next Lesson"}
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
