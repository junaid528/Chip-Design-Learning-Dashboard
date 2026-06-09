import { useState } from "react";
import {
  Users,
  MessageSquare,
  ThumbsUp,
  Reply,
  Search,
  Plus,
  TrendingUp,
  BookOpen,
  Award,
  Star,
  Send,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Separator } from "../components/ui/separator";

const discussions = [
  {
    id: 1,
    author: "Sarah Chen",
    avatar: "1",
    role: "ASIC Designer",
    title: "Best practices for clock domain crossing in high-speed designs",
    content: "I'm working on a 5GHz design and struggling with CDC. What are your recommended strategies?",
    tags: ["CDC", "Timing", "Advanced"],
    likes: 24,
    replies: 12,
    time: "2 hours ago",
    trending: true,
  },
  {
    id: 2,
    author: "Mike Johnson",
    avatar: "2",
    role: "Verification Engineer",
    title: "UVM testbench architecture for complex SoC designs",
    content: "Looking for advice on structuring UVM testbenches for multi-core processor verification.",
    tags: ["UVM", "Verification", "SoC"],
    likes: 18,
    replies: 8,
    time: "5 hours ago",
    trending: false,
  },
  {
    id: 3,
    author: "Priya Patel",
    avatar: "3",
    role: "RTL Designer",
    title: "Optimizing FSM encoding - Binary vs One-Hot vs Gray",
    content: "Detailed comparison of state encoding methods with real-world examples.",
    tags: ["FSM", "RTL", "Optimization"],
    likes: 45,
    replies: 23,
    time: "1 day ago",
    trending: true,
  },
  {
    id: 4,
    author: "Alex Rodriguez",
    avatar: "4",
    role: "Physical Design Engineer",
    title: "Timing closure tips for 7nm technology node",
    content: "Share your experiences and best practices for meeting timing in advanced nodes.",
    tags: ["Physical Design", "Timing", "Advanced"],
    likes: 32,
    replies: 15,
    time: "2 days ago",
    trending: false,
  },
];

const mentors = [
  {
    name: "Dr. Robert Kim",
    avatar: "5",
    expertise: "ASIC Design & Verification",
    experience: "15+ years at AMD",
    rating: 4.9,
    sessions: 156,
  },
  {
    name: "Emily Watson",
    avatar: "6",
    expertise: "Physical Design",
    experience: "12+ years at Intel",
    rating: 4.8,
    sessions: 134,
  },
  {
    name: "David Park",
    avatar: "7",
    expertise: "RTL & SystemVerilog",
    experience: "10+ years at NVIDIA",
    rating: 4.9,
    sessions: 198,
  },
];

const learningGroups = [
  {
    name: "Advanced RTL Design Study Group",
    members: 234,
    activity: "Very Active",
    description: "Weekly discussions on advanced RTL coding patterns",
  },
  {
    name: "FPGA Beginners Circle",
    members: 456,
    activity: "Active",
    description: "Support group for FPGA newcomers",
  },
  {
    name: "Verification Masters",
    members: 189,
    activity: "Active",
    description: "UVM, formal verification, and advanced methodologies",
  },
];

const resources = [
  {
    title: "RTL Design Checklist",
    type: "Document",
    downloads: 1234,
    rating: 4.8,
    author: "Sarah Chen",
  },
  {
    title: "Clock Domain Crossing Patterns",
    type: "Code Library",
    downloads: 892,
    rating: 4.9,
    author: "Mike Johnson",
  },
  {
    title: "UVM Testbench Templates",
    type: "Template",
    downloads: 2156,
    rating: 4.7,
    author: "Priya Patel",
  },
];

export default function Community() {
  const [selectedDiscussion, setSelectedDiscussion] = useState<number | null>(null);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Community</h1>
          <p className="text-muted-foreground">
            Connect with fellow learners, mentors, and industry professionals
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          New Discussion
        </Button>
      </div>

      {/* Search Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search discussions, topics, or resources..."
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="discussions" className="space-y-6">
        <TabsList>
          <TabsTrigger value="discussions">Discussions</TabsTrigger>
          <TabsTrigger value="mentors">Mentors</TabsTrigger>
          <TabsTrigger value="groups">Learning Groups</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
        </TabsList>

        <TabsContent value="discussions" className="space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Discussions List */}
            <div className="lg:col-span-2 space-y-4">
              {discussions.map((discussion) => (
                <Card
                  key={discussion.id}
                  className={`cursor-pointer transition-all ${
                    selectedDiscussion === discussion.id
                      ? "ring-2 ring-primary"
                      : "hover:border-primary/50"
                  }`}
                  onClick={() => setSelectedDiscussion(discussion.id)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="w-12 h-12">
                        <AvatarImage
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${discussion.avatar}`}
                        />
                        <AvatarFallback>{discussion.author[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="font-semibold">{discussion.author}</div>
                            <div className="text-xs text-muted-foreground">
                              {discussion.role} • {discussion.time}
                            </div>
                          </div>
                          {discussion.trending && (
                            <Badge className="gap-1 bg-orange-500">
                              <TrendingUp className="w-3 h-3" />
                              Trending
                            </Badge>
                          )}
                        </div>
                        <h3 className="font-semibold mb-2">{discussion.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          {discussion.content}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {discussion.tags.map((tag, i) => (
                            <Badge key={i} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <button className="flex items-center gap-1 hover:text-primary transition-colors">
                            <ThumbsUp className="w-4 h-4" />
                            <span>{discussion.likes}</span>
                          </button>
                          <button className="flex items-center gap-1 hover:text-primary transition-colors">
                            <MessageSquare className="w-4 h-4" />
                            <span>{discussion.replies} replies</span>
                          </button>
                          <button className="flex items-center gap-1 hover:text-primary transition-colors">
                            <Reply className="w-4 h-4" />
                            <span>Reply</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Trending Topics */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    Trending Topics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {[
                    { tag: "Clock Domain Crossing", count: 45 },
                    { tag: "UVM Basics", count: 38 },
                    { tag: "FSM Design", count: 32 },
                    { tag: "Timing Closure", count: 28 },
                    { tag: "Low Power Design", count: 24 },
                  ].map((topic, i) => (
                    <button
                      key={i}
                      className="w-full text-left p-2 rounded-lg hover:bg-accent transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{topic.tag}</span>
                        <Badge variant="secondary">{topic.count}</Badge>
                      </div>
                    </button>
                  ))}
                </CardContent>
              </Card>

              {/* Active Contributors */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Award className="w-4 h-4 text-primary" />
                    Top Contributors
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { name: "Sarah Chen", posts: 156, avatar: "1" },
                    { name: "Mike Johnson", posts: 134, avatar: "2" },
                    { name: "Priya Patel", posts: 128, avatar: "3" },
                  ].map((user, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarImage
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.avatar}`}
                        />
                        <AvatarFallback>{user.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="font-medium text-sm">{user.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {user.posts} contributions
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="mentors" className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            {mentors.map((mentor, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="text-center mb-4">
                    <Avatar className="w-20 h-20 mx-auto mb-3">
                      <AvatarImage
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${mentor.avatar}`}
                      />
                      <AvatarFallback>{mentor.name[0]}</AvatarFallback>
                    </Avatar>
                    <h3 className="font-semibold mb-1">{mentor.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      {mentor.expertise}
                    </p>
                    <div className="flex items-center justify-center gap-1 mb-2">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{mentor.rating}</span>
                      <span className="text-xs text-muted-foreground">
                        ({mentor.sessions} sessions)
                      </span>
                    </div>
                  </div>
                  <Separator className="mb-4" />
                  <div className="text-xs text-muted-foreground mb-4">
                    {mentor.experience}
                  </div>
                  <Button className="w-full gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Request Session
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="groups" className="space-y-4">
          {learningGroups.map((group, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">{group.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {group.description}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{group.members} members</span>
                      </div>
                      <Badge
                        className={
                          group.activity === "Very Active"
                            ? "bg-green-500"
                            : "bg-blue-500"
                        }
                      >
                        {group.activity}
                      </Badge>
                    </div>
                  </div>
                  <Button>Join Group</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="resources" className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            {resources.map((resource, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <Badge variant="secondary" className="text-xs mb-2">
                        {resource.type}
                      </Badge>
                      <h3 className="font-semibold line-clamp-2">{resource.title}</h3>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span>{resource.rating}</span>
                    </div>
                    <span>•</span>
                    <span>{resource.downloads} downloads</span>
                  </div>
                  <div className="text-xs text-muted-foreground mb-3">
                    By {resource.author}
                  </div>
                  <Button variant="outline" className="w-full gap-2">
                    <BookOpen className="w-4 h-4" />
                    View Resource
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
