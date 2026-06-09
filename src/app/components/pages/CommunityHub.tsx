import { useState } from "react";
import {
  MessageSquare,
  ThumbsUp,
  Users,
  Award,
  Search,
  Filter,
  TrendingUp,
  BookOpen,
  Send,
  Pin,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

const discussions = [
  {
    id: 1,
    title: "Best practices for FSM design in Verilog?",
    author: "John Doe",
    avatar: "JD",
    category: "RTL Design",
    replies: 12,
    likes: 24,
    isPinned: true,
    time: "2 hours ago",
    excerpt:
      "I'm working on a complex state machine and wondering what the community considers best practices...",
  },
  {
    id: 2,
    title: "Understanding Clock Domain Crossing",
    author: "Sarah Chen",
    avatar: "SC",
    category: "Timing",
    replies: 8,
    likes: 18,
    isPinned: false,
    time: "5 hours ago",
    excerpt:
      "Can someone explain the different CDC techniques and when to use each one?",
  },
  {
    id: 3,
    title: "FPGA vs ASIC: When to choose what?",
    author: "Mike Johnson",
    avatar: "MJ",
    category: "General",
    replies: 34,
    likes: 56,
    isPinned: true,
    time: "1 day ago",
    excerpt:
      "I'm starting a new project and trying to decide between FPGA and ASIC implementation...",
  },
  {
    id: 4,
    title: "Recommended resources for UVM verification",
    author: "Priya Sharma",
    avatar: "PS",
    category: "Verification",
    replies: 15,
    likes: 32,
    isPinned: false,
    time: "2 days ago",
    excerpt:
      "Looking for good tutorials and example projects for learning UVM methodology...",
  },
];

const mentors = [
  {
    name: "Dr. Sarah Chen",
    role: "ASIC Design Expert",
    avatar: "SC",
    expertise: ["ASIC", "Physical Design", "Timing"],
    students: 45,
    rating: 4.9,
  },
  {
    name: "Prof. Mike Johnson",
    role: "RTL Design Specialist",
    avatar: "MJ",
    expertise: ["Verilog", "SystemVerilog", "RTL"],
    students: 67,
    rating: 4.8,
  },
  {
    name: "Dr. Priya Sharma",
    role: "Verification Lead",
    avatar: "PS",
    expertise: ["UVM", "Verification", "Coverage"],
    students: 52,
    rating: 4.9,
  },
];

const learningGroups = [
  {
    name: "FPGA Enthusiasts",
    members: 234,
    activity: "Very Active",
    description: "Discussion group for FPGA development and projects",
  },
  {
    name: "RTL Design Masters",
    members: 189,
    activity: "Active",
    description: "Advanced RTL design techniques and best practices",
  },
  {
    name: "Verification Warriors",
    members: 156,
    activity: "Moderate",
    description: "Functional verification and UVM methodology",
  },
  {
    name: "VLSI Beginners",
    members: 421,
    activity: "Very Active",
    description: "Support group for students new to chip design",
  },
];

const resources = [
  {
    title: "Verilog Quick Reference Guide",
    type: "PDF",
    author: "ChipLearn Team",
    downloads: 1234,
  },
  {
    title: "ASIC Design Flow Template",
    type: "Template",
    author: "Dr. Sarah Chen",
    downloads: 856,
  },
  {
    title: "Timing Analysis Cheat Sheet",
    type: "PDF",
    author: "Mike Johnson",
    downloads: 723,
  },
  {
    title: "UVM Testbench Example",
    type: "Code",
    author: "Priya Sharma",
    downloads: 945,
  },
];

export function CommunityHub() {
  const [selectedTab, setSelectedTab] = useState("discussions");

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Community Hub</h1>
          <p className="text-muted-foreground">
            Connect, collaborate, and learn with fellow chip designers
          </p>
        </div>
        <Button>
          <MessageSquare className="w-4 h-4 mr-2" />
          New Discussion
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Members</p>
                <p className="text-2xl font-bold">2,847</p>
              </div>
              <Users className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Discussions</p>
                <p className="text-2xl font-bold">1,234</p>
              </div>
              <MessageSquare className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Mentors</p>
                <p className="text-2xl font-bold">45</p>
              </div>
              <Award className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Resources</p>
                <p className="text-2xl font-bold">567</p>
              </div>
              <BookOpen className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Search and Filter */}
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search discussions..." className="pl-10" />
            </div>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>

          {/* Tabs */}
          <Tabs
            value={selectedTab}
            onValueChange={setSelectedTab}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="discussions">Discussions</TabsTrigger>
              <TabsTrigger value="mentors">Mentors</TabsTrigger>
              <TabsTrigger value="resources">Resources</TabsTrigger>
            </TabsList>

            <TabsContent value="discussions" className="space-y-4 mt-6">
              {discussions.map((discussion) => (
                <Card
                  key={discussion.id}
                  className="hover:border-primary/50 transition-colors"
                >
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback>{discussion.avatar}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2 flex-1">
                            {discussion.isPinned && (
                              <Pin className="w-4 h-4 text-primary" />
                            )}
                            <h3 className="font-semibold hover:text-primary cursor-pointer">
                              {discussion.title}
                            </h3>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                          {discussion.excerpt}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="font-medium">{discussion.author}</span>
                          <Badge variant="secondary">{discussion.category}</Badge>
                          <div className="flex items-center gap-1">
                            <MessageSquare className="w-4 h-4" />
                            <span>{discussion.replies}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <ThumbsUp className="w-4 h-4" />
                            <span>{discussion.likes}</span>
                          </div>
                          <span className="ml-auto">{discussion.time}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="mentors" className="space-y-4 mt-6">
              {mentors.map((mentor, idx) => (
                <Card key={idx} className="hover:border-primary/50 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <Avatar className="w-16 h-16">
                        <AvatarFallback className="text-lg">
                          {mentor.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-lg">{mentor.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              {mentor.role}
                            </p>
                          </div>
                          <div className="flex items-center gap-1">
                            <Award className="w-4 h-4 text-yellow-500" />
                            <span className="font-medium">{mentor.rating}</span>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {mentor.expertise.map((skill, idx) => (
                            <Badge key={idx} variant="outline">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">
                            {mentor.students} students
                          </span>
                          <Button size="sm">Connect</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="resources" className="space-y-4 mt-6">
              {resources.map((resource, idx) => (
                <Card
                  key={idx}
                  className="hover:border-primary/50 transition-colors"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <BookOpen className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold mb-1">{resource.title}</h4>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Badge variant="outline">{resource.type}</Badge>
                            <span>•</span>
                            <span>{resource.author}</span>
                            <span>•</span>
                            <span>{resource.downloads} downloads</span>
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Download
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Learning Groups */}
          <Card>
            <CardHeader>
              <CardTitle>Learning Groups</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {learningGroups.map((group, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-accent">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-sm">{group.name}</h4>
                    <Badge
                      variant={
                        group.activity === "Very Active"
                          ? "default"
                          : "secondary"
                      }
                      className="text-xs"
                    >
                      {group.activity}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">
                    {group.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {group.members} members
                    </span>
                    <Button variant="ghost" size="sm" className="h-7 text-xs">
                      Join
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Trending Topics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Trending Topics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">#TimingAnalysis</span>
                <Badge variant="secondary">234</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">#FPGADesign</span>
                <Badge variant="secondary">189</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">#SystemVerilog</span>
                <Badge variant="secondary">167</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">#UVMVerification</span>
                <Badge variant="secondary">145</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">#PhysicalDesign</span>
                <Badge variant="secondary">123</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Ask a Question */}
          <Card>
            <CardHeader>
              <CardTitle>Ask a Question</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Textarea
                placeholder="What would you like to know?"
                className="min-h-[100px]"
              />
              <Button className="w-full">
                <Send className="w-4 h-4 mr-2" />
                Post Question
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
