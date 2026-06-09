import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import { useTheme } from "next-themes";
import {
  Home,
  Map,
  BookOpen,
  FolderKanban,
  Activity,
  CheckCircle2,
  BarChart3,
  Users,
  User,
  Moon,
  Sun,
  Cpu,
  Bell,
  Search,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";

const navigation = [
  { name: "Dashboard", href: "/app", icon: Home },
  { name: "Learning Roadmap", href: "/app/roadmap", icon: Map },
  { name: "Projects", href: "/app/projects", icon: FolderKanban },
  { name: "Simulation", href: "/app/simulation", icon: Activity },
  { name: "Verification", href: "/app/verification", icon: CheckCircle2 },
  { name: "Analytics", href: "/app/analytics", icon: BarChart3 },
  { name: "Community", href: "/app/community", icon: Users },
  { name: "Profile", href: "/app/profile", icon: User },
];

export default function MainLayout() {
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showWorkspaceDrawer, setShowWorkspaceDrawer] = useState(false);

  const isActive = (href: string) => {
    if (href === "/app") {
      return location.pathname === href;
    }
    return location.pathname.startsWith(href);
  };

  const pinnedResources = [
    { name: "Verilog Language Reference", type: "Docs", link: "#" },
    { name: "UVM 1.2 Class Library", type: "Standard", link: "#" },
    { name: "IEEE 1800-2017 (SystemVerilog)", type: "IEEE Spec", link: "#" },
    { name: "CTS Low Power Design Guide", type: "Cadence Guide", link: "#" },
  ];

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans selection:bg-primary selection:text-primary-foreground">
      {/* Sidebar */}
      <aside 
        className={`border-r border-slate-800 bg-slate-900 flex flex-col transition-all duration-300 relative ${
          isCollapsed ? "w-16" : "w-64"
        }`}
      >
        {/* Collapse Toggle Bubble */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-20 bg-slate-800 border border-slate-700 hover:bg-slate-700 w-6 h-6 rounded-full flex items-center justify-center z-50 text-slate-300 transition-transform shadow-md"
          title={isCollapsed ? "Expand Workspace Browser" : "Collapse Workspace Browser"}
        >
          {isCollapsed ? "→" : "←"}
        </button>

        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-slate-800">
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="w-8 h-8 bg-indigo-600 rounded-md flex items-center justify-center flex-shrink-0 animate-pulse">
              <Cpu className="w-5 h-5 text-white" />
            </div>
            {!isCollapsed && (
              <div className="transition-opacity duration-200">
                <div className="font-mono text-sm tracking-wider font-bold text-white uppercase">VLSI-OS PRO</div>
                <div className="text-[10px] text-slate-400 font-medium">Enterprise EDA learning Suite</div>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <button
                key={item.name}
                onClick={() => navigate(item.href)}
                className={`w-full flex items-center rounded-md transition-all duration-150 py-2.5 ${
                  isCollapsed ? "justify-center px-1" : "px-3 gap-3"
                } ${
                  active
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 font-semibold"
                    : "text-slate-400 hover:bg-slate-850 hover:text-white"
                }`}
                title={isCollapsed ? item.name : undefined}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!isCollapsed && <span className="text-sm">{item.name}</span>}
              </button>
            );
          })}

          {/* Quick Pinned Resources Category */}
          {!isCollapsed && (
            <div className="pt-6 pb-2 px-3">
              <div className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">Dock Pins</div>
              <div className="mt-2 space-y-2">
                {pinnedResources.map((res, idx) => (
                  <a
                    key={idx}
                    href={res.link}
                    className="flex flex-col p-2 bg-slate-950/40 rounded border border-slate-800/60 hover:border-slate-700 transition"
                  >
                    <span className="text-xs text-slate-300 truncate font-medium">{res.name}</span>
                    <span className="text-[9px] font-mono text-indigo-400 mt-0.5">{res.type}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-slate-800">
          <div className="bg-slate-950/60 rounded-md p-3">
            <div className={`flex items-center gap-2 ${isCollapsed ? "justify-center" : "mb-1"}`}>
              <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></div>
              {!isCollapsed && <span className="text-xs font-mono text-emerald-400">EDA Core Live</span>}
            </div>
            {!isCollapsed && (
              <>
                <div className="text-xs text-slate-400">Current Run:</div>
                <div className="text-lg font-bold text-slate-100 font-mono">1.25GHz ASIC</div>
              </>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden bg-slate-950">
        {/* Top Header */}
        <header className="h-16 border-b border-slate-800 bg-slate-900/90 backdrop-blur flex items-center justify-between px-6 z-10">
          {/* Search */}
          <div className="flex-1 max-w-xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Query registers, netlists, signals, testbenches..."
                className="pl-9 bg-slate-950 border-slate-800 text-slate-200 placeholder:text-slate-500 focus-visible:ring-indigo-600 h-9"
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Quick Specs Drawer Button */}
            <Button 
              variant="outline" 
              size="sm" 
              className="border-slate-800 bg-slate-950 text-xs font-mono hover:bg-slate-850"
              onClick={() => setShowWorkspaceDrawer(!showWorkspaceDrawer)}
            >
              📊 [EDA Control Drawer]
            </Button>

            <Button variant="ghost" size="icon" className="relative text-slate-300 hover:text-white">
              <Bell className="w-5 h-5" />
              <Badge className="absolute -top-1 -right-1 w-4 h-4 bg-rose-600 text-[9px] flex items-center justify-center p-0 rounded-full font-mono">
                5
              </Badge>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="text-slate-300 hover:text-white"
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2 text-slate-300 hover:text-white hover:bg-slate-850 p-2 rounded-md">
                  <Avatar className="w-8 h-8 ring-1 ring-slate-800">
                    <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=user_pro" />
                    <AvatarFallback>EN</AvatarFallback>
                  </Avatar>
                  <div className="text-left hidden md:block">
                    <div className="text-xs font-semibold text-slate-100">Engr. John Doe</div>
                    <div className="text-[10px] font-mono text-emerald-400">
                      RTL Senior Fellow
                    </div>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-slate-900 border-slate-800 text-slate-100">
                <DropdownMenuLabel>EDA Profile Console</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-slate-850" />
                <DropdownMenuItem onClick={() => navigate("/app/profile")} className="focus:bg-slate-800 focus:text-white">
                  <User className="w-4 h-4 mr-2" />
                  Credentials & Portfolio
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/app/analytics")} className="focus:bg-slate-800 focus:text-white">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  PPA & Learn Analytics
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-slate-850" />
                <DropdownMenuItem onClick={() => navigate("/")} className="focus:bg-rose-950 focus:text-rose-200">
                  Disconnect Core (Logout)
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Custom Workspace Control Drawer Overlay */}
        {showWorkspaceDrawer && (
          <div className="bg-slate-900 border-b border-slate-800 p-4 grid grid-cols-2 md:grid-cols-4 gap-4 z-40 shadow-2xl animate-in slide-in-from-top duration-200">
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-xs text-slate-400 block mb-1">Cell Library Tech Nodes</span>
              <select className="w-full bg-slate-900 border border-slate-700 text-xs py-1 px-2 rounded font-mono text-emerald-300">
                <option>Intel 18A (1.8nm GAA)</option>
                <option>TSMC N3E (3nm FinFET)</option>
                <option>TSMC N5 (5nm FinFET)</option>
                <option>GlobalFoundries 12LP (12nm)</option>
              </select>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-xs text-slate-400 block mb-1">RTL Power Optimizations</span>
              <div className="flex gap-2">
                <Badge className="bg-indigo-600/30 text-indigo-400 border border-indigo-500/30 text-[10px]">Clock Gating</Badge>
                <Badge className="bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 text-[10px]">Multi-Vt</Badge>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-xs text-slate-400 block mb-1">UVM Coverage Goal</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-mono font-bold text-white">95% Goal</span>
                <span className="text-xs text-slate-500">(Currently 87.5%)</span>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-400 block mb-0.5">Recruiter Demo Overlay</span>
                <span className="text-[10px] text-indigo-400 font-medium">Auto-enable highlights</span>
              </div>
              <Button size="sm" className="bg-indigo-600 hover:bg-indigo-500 text-[10px] h-7" onClick={() => navigate("/app")}>Go Dashboard</Button>
            </div>
          </div>
        )}

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-slate-950 text-slate-100">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
