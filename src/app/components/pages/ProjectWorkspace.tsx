import {
  FolderKanban,
  Plus,
  Search,
  Filter,
  Clock,
  CheckCircle2,
  AlertCircle,
  Users,
  Calendar,
  MoreVertical,
  GitBranch,
  FileText,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

const projects = [
  {
    id: 1,
    name: "8-bit ALU Design",
    description: "Arithmetic Logic Unit with add, sub, and, or operations",
    status: "in-progress",
    progress: 75,
    dueDate: "June 15, 2026",
    team: [
      { name: "You", avatar: "AK" },
      { name: "Sarah", avatar: "SC" },
    ],
    stage: "Verification",
    priority: "high",
    files: 12,
    commits: 24,
  },
  {
    id: 2,
    name: "UART Controller",
    description: "Universal Asynchronous Receiver-Transmitter implementation",
    status: "in-progress",
    progress: 45,
    dueDate: "June 20, 2026",
    team: [{ name: "You", avatar: "AK" }],
    stage: "RTL Design",
    priority: "medium",
    files: 8,
    commits: 15,
  },
  {
    id: 3,
    name: "32-bit RISC Processor",
    description: "Simple RISC-V compatible processor core",
    status: "planning",
    progress: 10,
    dueDate: "July 5, 2026",
    team: [
      { name: "You", avatar: "AK" },
      { name: "Mike", avatar: "MJ" },
      { name: "Priya", avatar: "PS" },
    ],
    stage: "Architecture",
    priority: "high",
    files: 3,
    commits: 5,
  },
  {
    id: 4,
    name: "SPI Master Interface",
    description: "Serial Peripheral Interface master controller",
    status: "completed",
    progress: 100,
    dueDate: "June 1, 2026",
    team: [{ name: "You", avatar: "AK" }],
    stage: "Completed",
    priority: "low",
    files: 6,
    commits: 18,
  },
];

const milestones = [
  {
    title: "Architecture Design Review",
    date: "June 10, 2026",
    status: "completed",
    project: "8-bit ALU Design",
  },
  {
    title: "RTL Code Complete",
    date: "June 12, 2026",
    status: "in-progress",
    project: "8-bit ALU Design",
  },
  {
    title: "Verification Complete",
    date: "June 14, 2026",
    status: "upcoming",
    project: "8-bit ALU Design",
  },
  {
    title: "Final Documentation",
    date: "June 15, 2026",
    status: "upcoming",
    project: "8-bit ALU Design",
  },
];

const recentActivity = [
  {
    user: "You",
    action: "uploaded testbench files",
    project: "8-bit ALU Design",
    time: "2 hours ago",
  },
  {
    user: "Sarah Chen",
    action: "completed timing analysis",
    project: "8-bit ALU Design",
    time: "4 hours ago",
  },
  {
    user: "You",
    action: "started RTL implementation",
    project: "UART Controller",
    time: "1 day ago",
  },
];

function ProjectCard({ project }: { project: any }) {
  return (
    <Card className="hover:border-primary/50 transition-colors">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold text-lg">{project.name}</h3>
              <Badge
                variant={
                  project.priority === "high"
                    ? "destructive"
                    : project.priority === "medium"
                    ? "default"
                    : "secondary"
                }
              >
                {project.priority}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-3">
              {project.description}
            </p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>View Details</DropdownMenuItem>
              <DropdownMenuItem>Edit Project</DropdownMenuItem>
              <DropdownMenuItem>Share</DropdownMenuItem>
              <DropdownMenuItem className="text-destructive">
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium">{project.progress}%</span>
          </div>
          <Progress value={project.progress} className="h-2" />

          <div className="flex items-center justify-between pt-3 border-t border-border">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <FileText className="w-4 h-4" />
                <span>{project.files}</span>
              </div>
              <div className="flex items-center gap-1">
                <GitBranch className="w-4 h-4" />
                <span>{project.commits}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{project.dueDate}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="flex -space-x-2">
              {project.team.map((member: any, idx: number) => (
                <Avatar key={idx} className="w-8 h-8 border-2 border-background">
                  <AvatarFallback className="text-xs">{member.avatar}</AvatarFallback>
                </Avatar>
              ))}
            </div>
            <Badge variant="outline">{project.stage}</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function ProjectWorkspace() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Project Workspace</h1>
          <p className="text-muted-foreground">
            Manage your chip design projects and track progress
          </p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          New Project
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Projects</p>
                <p className="text-2xl font-bold">4</p>
              </div>
              <FolderKanban className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">In Progress</p>
                <p className="text-2xl font-bold">2</p>
              </div>
              <Clock className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Completed</p>
                <p className="text-2xl font-bold">1</p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Due Soon</p>
                <p className="text-2xl font-bold">1</p>
              </div>
              <AlertCircle className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Projects List */}
        <div className="lg:col-span-2 space-y-6">
          {/* Filters */}
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search projects..." className="pl-10" />
            </div>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="all" className="w-full">
            <TabsList>
              <TabsTrigger value="all">All Projects</TabsTrigger>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4 mt-6">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </TabsContent>

            <TabsContent value="active" className="space-y-4 mt-6">
              {projects
                .filter((p) => p.status !== "completed")
                .map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
            </TabsContent>

            <TabsContent value="completed" className="space-y-4 mt-6">
              {projects
                .filter((p) => p.status === "completed")
                .map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Milestones */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Milestones</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {milestones.map((milestone, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="flex-shrink-0 mt-1">
                    {milestone.status === "completed" ? (
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    ) : milestone.status === "in-progress" ? (
                      <Clock className="w-5 h-5 text-blue-500" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm mb-1">{milestone.title}</h4>
                    <p className="text-xs text-muted-foreground mb-1">
                      {milestone.project}
                    </p>
                    <p className="text-xs text-muted-foreground">{milestone.date}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivity.map((activity, idx) => (
                <div key={idx} className="space-y-1">
                  <p className="text-sm">
                    <span className="font-medium">{activity.user}</span>{" "}
                    {activity.action}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {activity.project} • {activity.time}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Team Collaboration */}
          <Card>
            <CardHeader>
              <CardTitle>Team Members</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>AK</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-medium text-sm">Alex Kumar</p>
                  <p className="text-xs text-muted-foreground">Project Lead</p>
                </div>
                <div className="w-2 h-2 rounded-full bg-green-500" />
              </div>
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>SC</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-medium text-sm">Sarah Chen</p>
                  <p className="text-xs text-muted-foreground">Verification</p>
                </div>
                <div className="w-2 h-2 rounded-full bg-green-500" />
              </div>
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>MJ</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-medium text-sm">Mike Johnson</p>
                  <p className="text-xs text-muted-foreground">RTL Design</p>
                </div>
                <div className="w-2 h-2 rounded-full bg-gray-400" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
