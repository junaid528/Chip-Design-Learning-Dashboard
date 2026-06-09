import { Link } from "react-router";
import {
  BookOpen,
  Clock,
  Award,
  TrendingUp,
  Play,
  ChevronRight,
  Flame,
  Target,
  Calendar,
  CheckCircle2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

const enrolledCourses = [
  {
    id: 1,
    title: "RTL Design with Verilog",
    progress: 68,
    nextLesson: "Sequential Logic Design",
    instructor: "Dr. Sarah Chen",
    duration: "45 min",
    thumbnail: "bg-gradient-to-br from-blue-500 to-cyan-600",
  },
  {
    id: 2,
    title: "ASIC Design Flow",
    progress: 34,
    nextLesson: "Synthesis Fundamentals",
    instructor: "Prof. Mike Johnson",
    duration: "38 min",
    thumbnail: "bg-gradient-to-br from-purple-500 to-pink-600",
  },
  {
    id: 3,
    title: "Digital Verification",
    progress: 82,
    nextLesson: "Coverage Analysis",
    instructor: "Dr. Priya Sharma",
    duration: "52 min",
    thumbnail: "bg-gradient-to-br from-green-500 to-emerald-600",
  },
];

const recentActivity = [
  {
    type: "completed",
    title: "Completed: Combinational Logic Quiz",
    time: "2 hours ago",
    score: "95%",
  },
  {
    type: "started",
    title: "Started: Physical Design Basics",
    time: "5 hours ago",
  },
  {
    type: "achievement",
    title: "Earned: RTL Design Fundamentals Badge",
    time: "1 day ago",
  },
  {
    type: "project",
    title: "Submitted: 8-bit ALU Design Project",
    time: "2 days ago",
  },
];

const upcomingAssessments = [
  {
    title: "Timing Analysis Test",
    date: "June 12, 2026",
    type: "Quiz",
  },
  {
    title: "FPGA Implementation Project",
    date: "June 15, 2026",
    type: "Project",
  },
  {
    title: "Verification Concepts Exam",
    date: "June 18, 2026",
    type: "Exam",
  },
];

const recommendedModules = [
  {
    title: "Advanced Timing Constraints",
    category: "Physical Design",
    difficulty: "Advanced",
    duration: "3 hours",
  },
  {
    title: "SystemVerilog Assertions",
    category: "Verification",
    difficulty: "Intermediate",
    duration: "2.5 hours",
  },
  {
    title: "Low Power Design Techniques",
    category: "ASIC Design",
    difficulty: "Advanced",
    duration: "4 hours",
  },
];

export function LearningDashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Welcome back, Alex! 👋</h1>
        <p className="text-muted-foreground">
          Continue your chip design journey. You're making great progress!
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  Learning Streak
                </p>
                <p className="text-3xl font-bold">24 days</p>
              </div>
              <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center">
                <Flame className="w-6 h-6 text-orange-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  Courses Enrolled
                </p>
                <p className="text-3xl font-bold">8</p>
              </div>
              <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  Hours Learned
                </p>
                <p className="text-3xl font-bold">127</p>
              </div>
              <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  Achievements
                </p>
                <p className="text-3xl font-bold">15</p>
              </div>
              <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6 text-purple-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Continue Learning */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Continue Learning</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/roadmap">
                  View All
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {enrolledCourses.map((course) => (
                <div
                  key={course.id}
                  className="flex gap-4 p-4 rounded-lg border border-border hover:border-primary/50 transition-colors group"
                >
                  <div
                    className={`w-24 h-24 rounded-lg ${course.thumbnail} flex items-center justify-center flex-shrink-0`}
                  >
                    <Play className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      Next: {course.nextLesson}
                    </p>
                    <div className="flex items-center gap-2 mb-2">
                      <Progress value={course.progress} className="h-2" />
                      <span className="text-sm font-medium text-muted-foreground">
                        {course.progress}%
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{course.instructor}</span>
                      <span>•</span>
                      <span>{course.duration}</span>
                    </div>
                  </div>
                  <Button className="self-start" asChild>
                    <Link to="/learn/rtl-design">Continue</Link>
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recommended Modules */}
          <Card>
            <CardHeader>
              <CardTitle>Recommended for You</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recommendedModules.map((module, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-accent transition-colors"
                >
                  <div className="flex-1">
                    <h4 className="font-medium mb-1">{module.title}</h4>
                    <div className="flex gap-2">
                      <Badge variant="secondary">{module.category}</Badge>
                      <Badge variant="outline">{module.difficulty}</Badge>
                      <span className="text-xs text-muted-foreground flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {module.duration}
                      </span>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    Enroll
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Daily Goal */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                Daily Goal
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Learning Time</span>
                  <span className="text-sm font-medium">45/60 min</span>
                </div>
                <Progress value={75} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  15 minutes to reach your daily goal!
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Assessments */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Upcoming
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingAssessments.map((assessment, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm mb-1">
                      {assessment.title}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {assessment.date}
                    </p>
                    <Badge variant="outline" className="mt-1 text-xs">
                      {assessment.type}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivity.map((activity, idx) => (
                <div key={idx} className="flex gap-3">
                  <div
                    className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                      activity.type === "completed"
                        ? "bg-green-500"
                        : activity.type === "achievement"
                        ? "bg-purple-500"
                        : "bg-blue-500"
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{activity.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-xs text-muted-foreground">
                        {activity.time}
                      </p>
                      {activity.score && (
                        <>
                          <span className="text-xs text-muted-foreground">
                            •
                          </span>
                          <p className="text-xs font-medium text-green-600">
                            {activity.score}
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
