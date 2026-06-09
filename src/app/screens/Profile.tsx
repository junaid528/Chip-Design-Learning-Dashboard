import { useState } from "react";
import {
  User,
  Mail,
  Briefcase,
  MapPin,
  Calendar,
  Award,
  Download,
  Share2,
  Edit,
  Save,
  CheckCircle2,
  Trophy,
  Target,
  BookOpen,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Progress } from "../components/ui/progress";
import { Separator } from "../components/ui/separator";

const certificates = [
  {
    id: 1,
    title: "Digital Design Fundamentals",
    issuer: "ChipLearn Academy",
    date: "May 2026",
    score: 95,
    credentialId: "CDL-DDF-2026-0547",
  },
  {
    id: 2,
    title: "Advanced RTL Design Patterns",
    issuer: "ChipLearn Academy",
    date: "June 2026",
    score: 92,
    credentialId: "CDL-ARTL-2026-0689",
  },
  {
    id: 3,
    title: "Verilog HDL Mastery",
    issuer: "ChipLearn Academy",
    date: "June 2026",
    score: 98,
    credentialId: "CDL-VHM-2026-0712",
  },
];

const achievements = [
  {
    id: 1,
    title: "RTL Master",
    description: "Complete all RTL design modules",
    icon: Trophy,
    earned: true,
    date: "June 2026",
  },
  {
    id: 2,
    title: "15-Day Streak",
    description: "Maintain a 15-day learning streak",
    icon: Target,
    earned: true,
    date: "June 2026",
  },
  {
    id: 3,
    title: "Fast Learner",
    description: "Complete 5 courses in one month",
    icon: BookOpen,
    earned: true,
    date: "May 2026",
  },
  {
    id: 4,
    title: "Perfect Score",
    description: "Achieve 100% on 3 assessments",
    icon: Award,
    earned: true,
    date: "May 2026",
  },
  {
    id: 5,
    title: "Code Review Expert",
    description: "Pass 50 code reviews",
    icon: CheckCircle2,
    earned: false,
    progress: 42,
  },
  {
    id: 6,
    title: "Community Helper",
    description: "Answer 25 community questions",
    icon: User,
    earned: false,
    progress: 18,
  },
];

const skills = [
  { name: "RTL Design", level: 85, endorsements: 12 },
  { name: "Verilog/SystemVerilog", level: 92, endorsements: 15 },
  { name: "Digital Design", level: 88, endorsements: 10 },
  { name: "FPGA Development", level: 78, endorsements: 8 },
  { name: "Verification", level: 68, endorsements: 6 },
  { name: "Timing Analysis", level: 72, endorsements: 7 },
];

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "John Doe",
    title: "Advanced Learner",
    email: "john.doe@example.com",
    location: "San Francisco, CA",
    bio: "Passionate about chip design and VLSI. Currently learning advanced RTL design patterns and ASIC design flow. Looking to transition into a semiconductor design role.",
  });

  const handleSave = () => {
    setIsEditing(false);
    // Save logic here
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">My Profile</h1>
        <p className="text-muted-foreground">
          Manage your profile, view achievements, and download certificates
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Sidebar - Profile Info */}
        <div className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <div className="text-center mb-6">
                <Avatar className="w-24 h-24 mx-auto mb-4">
                  <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=user" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                {isEditing ? (
                  <div className="space-y-2">
                    <Input
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="text-center"
                    />
                    <Input
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      className="text-center text-sm"
                    />
                  </div>
                ) : (
                  <>
                    <h2 className="text-xl font-bold">{formData.name}</h2>
                    <p className="text-muted-foreground">{formData.title}</p>
                  </>
                )}
              </div>

              <Separator className="mb-6" />

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  {isEditing ? (
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="text-sm"
                    />
                  ) : (
                    <span>{formData.email}</span>
                  )}
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  {isEditing ? (
                    <Input
                      value={formData.location}
                      onChange={(e) =>
                        setFormData({ ...formData, location: e.target.value })
                      }
                      className="text-sm"
                    />
                  ) : (
                    <span>{formData.location}</span>
                  )}
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span>Joined January 2026</span>
                </div>
              </div>

              <Separator className="my-6" />

              <div className="space-y-3">
                {isEditing ? (
                  <>
                    <Label>Bio</Label>
                    <Textarea
                      value={formData.bio}
                      onChange={(e) =>
                        setFormData({ ...formData, bio: e.target.value })
                      }
                      rows={5}
                    />
                  </>
                ) : (
                  <p className="text-sm text-muted-foreground">{formData.bio}</p>
                )}
              </div>

              <div className="mt-6 flex gap-2">
                {isEditing ? (
                  <>
                    <Button onClick={handleSave} className="flex-1 gap-2">
                      <Save className="w-4 h-4" />
                      Save
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setIsEditing(false)}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <Button
                    onClick={() => setIsEditing(true)}
                    className="w-full gap-2"
                  >
                    <Edit className="w-4 h-4" />
                    Edit Profile
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Learning Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-primary/5 text-center">
                  <div className="text-2xl font-bold text-primary">8</div>
                  <div className="text-xs text-muted-foreground">Courses</div>
                </div>
                <div className="p-3 rounded-lg bg-green-500/5 text-center">
                  <div className="text-2xl font-bold text-green-500">127h</div>
                  <div className="text-xs text-muted-foreground">Hours</div>
                </div>
                <div className="p-3 rounded-lg bg-blue-500/5 text-center">
                  <div className="text-2xl font-bold text-blue-500">12</div>
                  <div className="text-xs text-muted-foreground">Skills</div>
                </div>
                <div className="p-3 rounded-lg bg-purple-500/5 text-center">
                  <div className="text-2xl font-bold text-purple-500">15</div>
                  <div className="text-xs text-muted-foreground">Days Streak</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="certificates" className="space-y-6">
            <TabsList>
              <TabsTrigger value="certificates">Certificates</TabsTrigger>
              <TabsTrigger value="achievements">Achievements</TabsTrigger>
              <TabsTrigger value="skills">Skills</TabsTrigger>
            </TabsList>

            <TabsContent value="certificates" className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold">Earned Certificates</h3>
                  <p className="text-sm text-muted-foreground">
                    {certificates.length} certificates earned
                  </p>
                </div>
                <Button variant="outline" className="gap-2">
                  <Share2 className="w-4 h-4" />
                  Share All
                </Button>
              </div>

              {certificates.map((cert) => (
                <Card key={cert.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-12 h-12 bg-gradient-to-br from-primary to-blue-500 rounded-lg flex items-center justify-center">
                            <Award className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-semibold">{cert.title}</h3>
                            <p className="text-sm text-muted-foreground">
                              {cert.issuer}
                            </p>
                          </div>
                        </div>
                      </div>
                      <Badge className="bg-green-500">Score: {cert.score}%</Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                      <div>
                        <div className="text-muted-foreground">Issue Date</div>
                        <div className="font-medium">{cert.date}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Credential ID</div>
                        <div className="font-medium font-mono text-xs">
                          {cert.credentialId}
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="gap-2">
                        <Download className="w-4 h-4" />
                        Download PDF
                      </Button>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Share2 className="w-4 h-4" />
                        Share
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="achievements" className="space-y-4">
              <div className="mb-4">
                <h3 className="font-semibold mb-1">Unlocked Achievements</h3>
                <p className="text-sm text-muted-foreground">
                  {achievements.filter((a) => a.earned).length} of{" "}
                  {achievements.length} achievements unlocked
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {achievements.map((achievement) => {
                  const Icon = achievement.icon;
                  return (
                    <Card
                      key={achievement.id}
                      className={
                        achievement.earned
                          ? "bg-gradient-to-br from-primary/5 to-blue-500/5 border-primary/20"
                          : "opacity-60"
                      }
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div
                            className={`w-16 h-16 rounded-full flex items-center justify-center ${
                              achievement.earned
                                ? "bg-primary"
                                : "bg-muted"
                            }`}
                          >
                            <Icon
                              className={`w-8 h-8 ${
                                achievement.earned
                                  ? "text-primary-foreground"
                                  : "text-muted-foreground"
                              }`}
                            />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">
                              {achievement.title}
                            </h4>
                            <p className="text-sm text-muted-foreground mb-2">
                              {achievement.description}
                            </p>
                            {achievement.earned ? (
                              <Badge className="bg-green-500">
                                <CheckCircle2 className="w-3 h-3 mr-1" />
                                Earned {achievement.date}
                              </Badge>
                            ) : (
                              <div>
                                <div className="flex items-center justify-between text-xs mb-1">
                                  <span className="text-muted-foreground">
                                    Progress
                                  </span>
                                  <span className="font-medium">
                                    {achievement.progress}%
                                  </span>
                                </div>
                                <Progress value={achievement.progress} className="h-2" />
                              </div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>

            <TabsContent value="skills" className="space-y-4">
              <div className="mb-4">
                <h3 className="font-semibold mb-1">Technical Skills</h3>
                <p className="text-sm text-muted-foreground">
                  Skills earned through courses and assessments
                </p>
              </div>

              <div className="space-y-4">
                {skills.map((skill, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-semibold">{skill.name}</h4>
                          <p className="text-xs text-muted-foreground">
                            {skill.endorsements} endorsements
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary">
                            {skill.level}%
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Proficiency
                          </div>
                        </div>
                      </div>
                      <Progress value={skill.level} className="h-3" />
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="bg-muted/50">
                <CardContent className="p-6">
                  <div className="text-center">
                    <Target className="w-12 h-12 text-primary mx-auto mb-3" />
                    <h4 className="font-semibold mb-2">Add More Skills</h4>
                    <p className="text-sm text-muted-foreground mb-4">
                      Complete more courses to unlock additional skills
                    </p>
                    <Button variant="outline">Browse Courses</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
