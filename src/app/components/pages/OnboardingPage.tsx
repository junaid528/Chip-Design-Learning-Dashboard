import { useState } from "react";
import { Link } from "react-router";
import { Cpu, ChevronRight, Check } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Progress } from "../ui/progress";

const learningPaths = [
  {
    id: "digital",
    title: "Digital Design Fundamentals",
    description: "Start from basics: Boolean algebra, combinational & sequential logic",
    duration: "8 weeks",
    level: "Beginner",
  },
  {
    id: "rtl",
    title: "RTL Design & Verification",
    description: "Verilog/SystemVerilog, testbenches, and functional verification",
    duration: "12 weeks",
    level: "Intermediate",
  },
  {
    id: "asic",
    title: "ASIC Design Flow",
    description: "Synthesis, place & route, timing analysis, and physical design",
    duration: "16 weeks",
    level: "Advanced",
  },
  {
    id: "fpga",
    title: "FPGA Development",
    description: "FPGA architecture, implementation, and embedded system design",
    duration: "10 weeks",
    level: "Intermediate",
  },
];

const skillLevels = [
  {
    id: "beginner",
    title: "Beginner",
    description: "New to digital design and hardware description languages",
  },
  {
    id: "intermediate",
    title: "Intermediate",
    description: "Familiar with Verilog/VHDL and basic digital circuits",
  },
  {
    id: "advanced",
    title: "Advanced",
    description: "Experienced with RTL design, synthesis, and verification",
  },
];

export function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [selectedPath, setSelectedPath] = useState<string>("");
  const [selectedLevel, setSelectedLevel] = useState<string>("");

  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Cpu className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-semibold">ChipLearn</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              Step {step} of {totalSteps}
            </span>
            <Link to="/login" className="text-sm text-primary hover:underline">
              Already have an account?
            </Link>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <Progress value={progress} className="h-2" />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-3xl space-y-8">
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold">Let's get started</h2>
                <p className="text-muted-foreground">
                  Tell us a bit about yourself to personalize your experience
                </p>
              </div>

              <div className="space-y-4 max-w-md mx-auto">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="Enter your name" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@university.edu"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role">I am a...</Label>
                  <RadioGroup defaultValue="student">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="student" id="student" />
                      <Label htmlFor="student" className="font-normal">
                        Student (ECE/VLSI Engineering)
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="professional" id="professional" />
                      <Label htmlFor="professional" className="font-normal">
                        Working Professional
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="enthusiast" id="enthusiast" />
                      <Label htmlFor="enthusiast" className="font-normal">
                        Hardware Enthusiast
                      </Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>

              <div className="flex justify-center">
                <Button size="lg" onClick={() => setStep(2)}>
                  Continue
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold">Choose your skill level</h2>
                <p className="text-muted-foreground">
                  This helps us recommend the right courses for you
                </p>
              </div>

              <div className="grid gap-4 max-w-2xl mx-auto">
                {skillLevels.map((level) => (
                  <button
                    key={level.id}
                    onClick={() => setSelectedLevel(level.id)}
                    className={`p-6 rounded-xl border-2 text-left transition-all ${
                      selectedLevel === level.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <h3 className="font-semibold">{level.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {level.description}
                        </p>
                      </div>
                      {selectedLevel === level.id && (
                        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                          <Check className="w-4 h-4 text-primary-foreground" />
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex justify-center gap-3">
                <Button variant="outline" size="lg" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button
                  size="lg"
                  onClick={() => setStep(3)}
                  disabled={!selectedLevel}
                >
                  Continue
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold">Select your learning path</h2>
                <p className="text-muted-foreground">
                  Pick a path to start your chip design journey
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {learningPaths.map((path) => (
                  <button
                    key={path.id}
                    onClick={() => setSelectedPath(path.id)}
                    className={`p-6 rounded-xl border-2 text-left transition-all ${
                      selectedPath === path.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{path.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          {path.description}
                        </p>
                      </div>
                      {selectedPath === path.id && (
                        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 ml-2">
                          <Check className="w-4 h-4 text-primary-foreground" />
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <span className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground">
                        {path.duration}
                      </span>
                      <span className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground">
                        {path.level}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex justify-center gap-3">
                <Button variant="outline" size="lg" onClick={() => setStep(2)}>
                  Back
                </Button>
                <Button
                  size="lg"
                  asChild
                  disabled={!selectedPath}
                >
                  <Link to="/">
                    Complete Setup
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
