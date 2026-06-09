import {
  User,
  Mail,
  MapPin,
  Calendar,
  Award,
  BookOpen,
  Clock,
  Edit,
  Share2,
  Download,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

const certificates = [
  {
    title: "Digital Design Fundamentals",
    issuer: "ChipLearn",
    date: "May 2026",
    credentialId: "CDL-2026-0425",
    verified: true,
  },
  {
    title: "RTL Design with Verilog",
    issuer: "ChipLearn",
    date: "June 2026",
    credentialId: "CDL-2026-0612",
    verified: true,
  },
  {
    title: "FPGA Development",
    issuer: "ChipLearn",
    date: "June 2026",
    credentialId: "CDL-2026-0615",
    verified: true,
  },
];

const skills = [
  { name: "Digital Design", level: "Expert", progress: 95 },
  { name: "Verilog/SystemVerilog", level: "Advanced", progress: 88 },
  { name: "RTL Design", level: "Advanced", progress: 85 },
  { name: "Verification", level: "Intermediate", progress: 78 },
  { name: "FPGA Design", level: "Intermediate", progress: 75 },
  { name: "ASIC Design Flow", level: "Intermediate", progress: 68 },
  { name: "Timing Analysis", level: "Beginner", progress: 60 },
  { name: "Physical Design", level: "Beginner", progress: 55 },
];

const achievements = [
  {
    icon: "🏆",
    title: "RTL Design Master",
    description: "Completed all RTL design courses with excellence",
    date: "June 5, 2026",
  },
  {
    icon: "🎯",
    title: "Perfect Score Champion",
    description: "Scored 100% on 5 assessments",
    date: "June 1, 2026",
  },
  {
    icon: "🔥",
    title: "30-Day Streak",
    description: "Learning streak milestone achieved",
    date: "May 28, 2026",
  },
  {
    icon: "👥",
    title: "Community Helper",
    description: "Helped 25 peers in discussions",
    date: "May 20, 2026",
  },
  {
    icon: "⚡",
    title: "Fast Learner",
    description: "Completed 5 courses in one month",
    date: "May 15, 2026",
  },
  {
    icon: "💡",
    title: "Problem Solver",
    description: "Solved 100 practice problems",
    date: "May 10, 2026",
  },
];

const projects = [
  {
    name: "8-bit ALU Design",
    status: "Completed",
    grade: "A+",
    date: "June 2026",
  },
  {
    name: "UART Controller",
    status: "In Progress",
    grade: "-",
    date: "June 2026",
  },
  {
    name: "SPI Master Interface",
    status: "Completed",
    grade: "A",
    date: "May 2026",
  },
];

const learningHistory = [
  { course: "Digital Design Fundamentals", completed: "March 2026", score: 94 },
  { course: "Boolean Algebra & Logic", completed: "March 2026", score: 92 },
  { course: "Combinational Logic Design", completed: "April 2026", score: 88 },
  { course: "Sequential Logic Design", completed: "April 2026", score: 90 },
  { course: "Finite State Machines", completed: "May 2026", score: 95 },
  { course: "Introduction to Verilog", completed: "May 2026", score: 91 },
];

export function ProfilePage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">My Profile</h1>
        <div className="flex gap-2">
          <Button variant="outline">
            <Share2 className="w-4 h-4 mr-2" />
            Share Profile
          </Button>
          <Button>
            <Edit className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
        </div>
      </div>

      {/* Profile Overview */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Avatar and Basic Info */}
            <div className="flex flex-col items-center md:items-start gap-4">
              <Avatar className="w-32 h-32">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" />
                <AvatarFallback className="text-3xl">AK</AvatarFallback>
              </Avatar>
              <div className="text-center md:text-left">
                <h2 className="text-2xl font-bold mb-1">Alex Kumar</h2>
                <p className="text-muted-foreground mb-3">VLSI Engineering Student</p>
                <Badge className="mb-2">Intermediate Level</Badge>
              </div>
            </div>

            {/* Profile Details */}
            <div className="flex-1 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span>alex.kumar@example.com</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span>Bangalore, India</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span>Joined March 2026</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <User className="w-4 h-4 text-muted-foreground" />
                  <span>Student ID: CL-2026-1847</span>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-border">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">127</div>
                  <div className="text-xs text-muted-foreground">Hours Learned</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">12</div>
                  <div className="text-xs text-muted-foreground">Courses Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">15</div>
                  <div className="text-xs text-muted-foreground">Achievements</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">91.5%</div>
                  <div className="text-xs text-muted-foreground">Avg Score</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs Section */}
      <Tabs defaultValue="skills" className="w-full">
        <TabsList>
          <TabsTrigger value="skills">Skills & Expertise</TabsTrigger>
          <TabsTrigger value="certificates">Certificates</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="history">Learning History</TabsTrigger>
        </TabsList>

        <TabsContent value="skills" className="space-y-6 mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Technical Skills</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {skills.map((skill, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <Badge variant="outline" className="text-xs">
                        {skill.level}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={skill.progress} className="h-2 flex-1" />
                      <span className="text-xs text-muted-foreground w-10 text-right">
                        {skill.progress}%
                      </span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Project Portfolio</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {projects.map((project, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-lg border border-border"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold">{project.name}</h4>
                      <Badge
                        variant={
                          project.status === "Completed"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {project.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{project.date}</span>
                      {project.grade !== "-" && (
                        <>
                          <span>•</span>
                          <span className="font-medium text-green-600">
                            Grade: {project.grade}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="certificates" className="space-y-6 mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            {certificates.map((cert, idx) => (
              <Card key={idx}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    {cert.verified && (
                      <Badge variant="default" className="bg-green-600">
                        Verified
                      </Badge>
                    )}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{cert.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Issued by {cert.issuer} • {cert.date}
                  </p>
                  <div className="p-3 bg-accent rounded-lg mb-4">
                    <p className="text-xs text-muted-foreground mb-1">
                      Credential ID
                    </p>
                    <p className="text-sm font-mono">{cert.credentialId}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="achievements" className="mt-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((achievement, idx) => (
              <Card key={idx}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                      {achievement.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold mb-1">{achievement.title}</h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        {achievement.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {achievement.date}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="history" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Completed Courses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {learningHistory.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-accent transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
                        <BookOpen className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-medium">{item.course}</h4>
                        <p className="text-sm text-muted-foreground">
                          Completed {item.completed}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-600">
                        {item.score}%
                      </div>
                      <div className="text-xs text-muted-foreground">Score</div>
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
