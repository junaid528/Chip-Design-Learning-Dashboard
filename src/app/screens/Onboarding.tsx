import { useState } from "react";
import { useNavigate } from "react-router";
import { Cpu, Check, ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { Badge } from "../components/ui/badge";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { Label } from "../components/ui/label";

const learningPaths = [
  {
    id: "digital",
    title: "Digital Design Fundamentals",
    description: "Start with the basics of digital logic and circuit design",
    duration: "8 weeks",
    level: "Beginner",
  },
  {
    id: "rtl",
    title: "RTL Design & Verilog",
    description: "Master hardware description languages and RTL coding",
    duration: "12 weeks",
    level: "Intermediate",
  },
  {
    id: "asic",
    title: "ASIC Design Flow",
    description: "Complete ASIC design from RTL to GDSII",
    duration: "16 weeks",
    level: "Advanced",
  },
  {
    id: "fpga",
    title: "FPGA Design & Implementation",
    description: "Learn FPGA architecture and implementation strategies",
    duration: "10 weeks",
    level: "Intermediate",
  },
  {
    id: "verification",
    title: "Design Verification",
    description: "UVM, SystemVerilog, and advanced verification techniques",
    duration: "14 weeks",
    level: "Advanced",
  },
  {
    id: "physical",
    title: "Physical Design",
    description: "Floor planning, placement, routing, and timing closure",
    duration: "12 weeks",
    level: "Advanced",
  },
];

const skillLevels = [
  {
    id: "beginner",
    title: "Beginner",
    description: "New to chip design and VLSI concepts",
  },
  {
    id: "intermediate",
    title: "Intermediate",
    description: "Familiar with digital design and basic HDL",
  },
  {
    id: "advanced",
    title: "Advanced",
    description: "Experienced in ASIC/FPGA design workflows",
  },
];

const interests = [
  "Digital Logic Design",
  "RTL Coding",
  "ASIC Design",
  "FPGA Development",
  "Verification & Testing",
  "Physical Design",
  "Timing Analysis",
  "Low Power Design",
  "Memory Design",
  "Mixed Signal Design",
];

export default function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedPath, setSelectedPath] = useState("");
  const [skillLevel, setSkillLevel] = useState("");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const progress = (step / 4) * 100;

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  };

  const handleComplete = () => {
    navigate("/app");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
              <Cpu className="w-7 h-7 text-primary-foreground" />
            </div>
            <div className="text-2xl font-bold">ChipLearn</div>
          </div>
          <h1 className="text-3xl font-bold mb-2">Welcome to Your Learning Journey</h1>
          <p className="text-muted-foreground">
            Let's personalize your chip design learning experience
          </p>
          <div className="mt-6 max-w-md mx-auto">
            <Progress value={progress} className="h-2" />
            <div className="flex justify-between mt-2 text-xs text-muted-foreground">
              <span>Step {step} of 4</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
          </div>
        </div>

        {/* Step Content */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle>
              {step === 1 && "Choose Your Learning Path"}
              {step === 2 && "What's Your Skill Level?"}
              {step === 3 && "Select Your Interests"}
              {step === 4 && "Ready to Start!"}
            </CardTitle>
            <CardDescription>
              {step === 1 && "Select the path that aligns with your career goals"}
              {step === 2 && "This helps us recommend appropriate content"}
              {step === 3 && "Pick topics you're most interested in (select multiple)"}
              {step === 4 && "Your personalized learning dashboard is ready"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Step 1: Learning Path */}
            {step === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {learningPaths.map((path) => (
                  <button
                    key={path.id}
                    onClick={() => setSelectedPath(path.id)}
                    className={`text-left p-4 rounded-lg border-2 transition-all ${
                      selectedPath === path.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold">{path.title}</h3>
                      {selectedPath === path.id && (
                        <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                          <Check className="w-3 h-3 text-primary-foreground" />
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {path.description}
                    </p>
                    <div className="flex gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {path.duration}
                      </Badge>
                      <Badge
                        variant={
                          path.level === "Beginner"
                            ? "default"
                            : path.level === "Intermediate"
                            ? "outline"
                            : "secondary"
                        }
                        className="text-xs"
                      >
                        {path.level}
                      </Badge>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Step 2: Skill Level */}
            {step === 2 && (
              <RadioGroup value={skillLevel} onValueChange={setSkillLevel}>
                <div className="space-y-3">
                  {skillLevels.map((level) => (
                    <div
                      key={level.id}
                      className={`flex items-start p-4 rounded-lg border-2 transition-all cursor-pointer ${
                        skillLevel === level.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                      onClick={() => setSkillLevel(level.id)}
                    >
                      <RadioGroupItem value={level.id} id={level.id} className="mt-1" />
                      <Label htmlFor={level.id} className="flex-1 ml-3 cursor-pointer">
                        <div className="font-semibold mb-1">{level.title}</div>
                        <div className="text-sm text-muted-foreground">
                          {level.description}
                        </div>
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            )}

            {/* Step 3: Interests */}
            {step === 3 && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {interests.map((interest) => (
                  <button
                    key={interest}
                    onClick={() => toggleInterest(interest)}
                    className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
                      selectedInterests.includes(interest)
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            )}

            {/* Step 4: Summary */}
            {step === 4 && (
              <div className="space-y-6">
                <div className="bg-muted rounded-lg p-6">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">
                        Learning Path
                      </div>
                      <div className="font-semibold">
                        {learningPaths.find((p) => p.id === selectedPath)?.title}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">
                        Skill Level
                      </div>
                      <div className="font-semibold capitalize">{skillLevel}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">
                        Selected Interests
                      </div>
                      <div className="font-semibold">
                        {selectedInterests.length} topics
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-lg p-4">
                    <div className="text-4xl font-bold text-primary mb-2">50+</div>
                    <div className="text-sm font-medium">
                      Curated courses waiting for you
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-lg p-4">
                    <div className="text-4xl font-bold text-primary mb-2">15+</div>
                    <div className="text-sm font-medium">
                      Hands-on projects to practice
                    </div>
                  </div>
                </div>

                <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <div className="font-semibold mb-1">You're all set!</div>
                    <div className="text-sm text-muted-foreground">
                      Your personalized dashboard has been configured based on your
                      selections. Start learning and track your progress in real-time.
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between mt-6">
          <Button
            variant="outline"
            onClick={() => setStep(step - 1)}
            disabled={step === 1}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <Button
            onClick={() => {
              if (step === 4) {
                handleComplete();
              } else {
                setStep(step + 1);
              }
            }}
            disabled={
              (step === 1 && !selectedPath) ||
              (step === 2 && !skillLevel) ||
              (step === 3 && selectedInterests.length === 0)
            }
            className="gap-2"
          >
            {step === 4 ? "Go to Dashboard" : "Continue"}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
