import { useState } from "react";
import { Link } from "wouter";
import {
  Mic2, MessageSquare, History, Settings, LogOut,
  Hexagon, LayoutDashboard, Bell, Search,
  Zap, ShieldCheck, Activity, Menu, X, ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import TextGenerator from "@/components/dashboard/TextGenerator";
import AudioStudio from "@/components/dashboard/AudioStudio";
import HistoryPanel from "@/components/dashboard/HistoryPanel";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<"generate" | "history" | "settings">("generate");
  const [textToSynthesize, setTextToSynthesize] = useState("");
  const [generatedText, setGeneratedText] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B0F19] flex overflow-hidden font-sans text-slate-200">
      {/* Background Effects */}
      <div className="scanline"></div>
      <div className="fixed inset-0 grid-lines pointer-events-none opacity-20"></div>

      {/* Sidebar Navigation */}
      <motion.aside
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="glass-panel border-r border-white/5 flex flex-col z-30 shrink-0 relative transition-all duration-500"
      >
        <div className="h-20 flex items-center px-6 border-b border-white/5 mb-4">
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 neon-border overflow-hidden">
                <Mic2 className="w-5 h-5 text-primary" />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 opacity-20 bg-gradient-to-tr from-primary to-transparent"
                />
              </div>
              <AnimatePresence>
                {isSidebarOpen && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="font-display font-bold text-xl tracking-tighter neon-text"
                  >
                    Quadra Bytes <span className="text-primary">Studio</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-2 font-mono uppercase text-[11px] tracking-widest overflow-y-auto no-scrollbar">
          <NavItem
            icon={<LayoutDashboard className="w-4 h-4" />}
            label="Overview"
            active={activeTab === "generate"}
            onClick={() => setActiveTab("generate")}
            collapsed={!isSidebarOpen}
          />
          <NavItem
            icon={<MessageSquare className="w-4 h-4" />}
            label="Studio"
            active={activeTab === "generate"}
            onClick={() => setActiveTab("generate")}
            collapsed={!isSidebarOpen}
          />
          <NavItem
            icon={<History className="w-4 h-4" />}
            label="Data Logs"
            active={activeTab === "history"}
            onClick={() => {
              setActiveTab("history");
              setIsHistoryOpen(true);
            }}
            collapsed={!isSidebarOpen}
          />

          <div className={`pt-6 pb-2 px-3 text-muted-foreground/30 text-[10px] font-bold ${!isSidebarOpen && 'text-center'}`}>
            {isSidebarOpen ? 'SYSTEM ARCHITECTURE' : '---'}
          </div>

          <NavItem
            icon={<Settings className="w-4 h-4" />}
            label="Parameters"
            active={activeTab === "settings"}
            onClick={() => setActiveTab("settings")}
            collapsed={!isSidebarOpen}
          />
          <NavItem
            icon={<ShieldCheck className="w-4 h-4" />}
            label="Security"
            active={false}
            onClick={() => { }}
            collapsed={!isSidebarOpen}
          />
        </nav>

        <div className="p-4 border-t border-white/5 space-y-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full justify-center text-muted-foreground hover:text-primary hover:bg-primary/5 border border-transparent hover:border-primary/20"
          >
            {isSidebarOpen ? <X className="w-4 h-4 mr-2" /> : <Menu className="w-4 h-4" />}
            {isSidebarOpen && "Collapse Nav"}
          </Button>

          <div className="glass-panel p-3 rounded-xl flex items-center gap-3 border border-white/5 overflow-hidden">
            <Avatar className="w-8 h-8 rounded-lg border border-white/10">
              <AvatarImage src="/avatar-mock.png" />
              <AvatarFallback className="bg-primary/20 text-primary text-xs">AZ</AvatarFallback>
            </Avatar>
            {isSidebarOpen && (
              <div className="flex-1 truncate">
                <p className="text-xs font-mono font-bold truncate">SYSTEMUSER_01</p>
                <div className="flex items-center gap-1.5">
                  <span className="status-pulse h-1.5 w-1.5"></span>
                  <p className="text-[9px] text-primary font-bold uppercase tracking-tighter">ELITE PROTOCOL</p>
                </div>
              </div>
            )}
            {isSidebarOpen && <LogOut className="w-4 h-4 text-muted-foreground hover:text-accent cursor-pointer transition-colors" />}
          </div>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        {/* Top Navbar */}
        <header className="h-20 flex items-center justify-between px-8 border-b border-white/5 bg-[#0B0F19]/80 backdrop-blur-md z-20">
          <div className="flex items-center gap-6 flex-1">
            <div className="relative group max-w-md w-full hidden lg:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <input
                placeholder="Search neural patterns..."
                className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all font-mono"
              />
              <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded border border-white/10 text-[10px] text-muted-foreground font-mono bg-white/5">⌘K</kbd>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/5 border border-primary/20">
                <Activity className="w-3.5 h-3.5 text-primary animate-pulse" />
                <span className="text-primary hidden sm:inline uppercase">Mainframe Active</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                <Zap className="w-3.5 h-3.5 text-secondary" />
                <span className="text-slate-400 hidden sm:inline uppercase">Latency: 12ms</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-white hover:bg-white/5">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-[#0B0F19]"></span>
            </Button>
            <div className="h-8 w-[1px] bg-white/10 mx-2 hidden sm:block"></div>
            <Button
              onClick={() => setIsHistoryOpen(!isHistoryOpen)}
              className={`hidden sm:flex items-center gap-2 font-mono text-xs uppercase tracking-widest ${isHistoryOpen ? 'bg-primary text-black' : 'bg-transparent text-primary hover:bg-primary/10 border border-primary/30'}`}
              variant={isHistoryOpen ? "default" : "outline"}
            >
              <History className="w-4 h-4" />
              {isHistoryOpen ? "Close Logs" : "View Logs"}
            </Button>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 relative overflow-y-auto no-scrollbar scroll-smooth p-6 md:p-10">
          <AnimatePresence mode="wait">
            {activeTab === "generate" && (
              <motion.div
                key="workspace"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="h-full flex flex-col"
              >
                <div className="flex items-end justify-between mb-8">
                  <div>
                    <h1 className="text-4xl font-display font-black tracking-tight uppercase italic neon-text mb-2">
                      Synthesis <span className="text-primary/50">Studio</span>
                    </h1>
                    <p className="text-muted-foreground font-mono text-xs uppercase tracking-[0.3em]">
                      Deployment Protocol v4.1 // Cognitive Engine v1.02
                    </p>
                  </div>
                  <div className="hidden lg:flex gap-4">
                    <div className="text-right">
                      <p className="text-[10px] font-mono text-muted-foreground uppercase opacity-50">Model Status</p>
                      <p className="text-xs font-mono font-bold text-primary">GPT-4_TURBO_OPTIMIZED</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-mono text-muted-foreground uppercase opacity-50">Audio Engine</p>
                      <p className="text-xs font-mono font-bold text-secondary">NEURAL_WAVE_VOICE_v2</p>
                    </div>
                  </div>
                </div>

                <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-12 xl:col-span-7 h-full">
                    <TextGenerator onGenerate={(prompt, text) => {
                      setGeneratedText(text);
                      setTextToSynthesize(text);
                    }} />
                  </div>
                  <div className="lg:col-span-12 xl:col-span-5 h-full">
                    <AudioStudio textToConvert={textToSynthesize} />
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "history" && (
              <motion.div
                key="history"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="h-full"
              >
                <HistoryPanel />
              </motion.div>
            )}

            {activeTab === "settings" && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="h-full flex items-center justify-center"
              >
                <div className="glass-panel p-12 rounded-[2rem] text-center max-w-lg border border-primary/20">
                  <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6 neon-border">
                    <Settings className="w-10 h-10 text-primary animate-spin-slow" />
                  </div>
                  <h2 className="text-2xl font-display font-bold uppercase mb-4 neon-text">System Configuration</h2>
                  <p className="text-slate-400 font-mono text-sm leading-relaxed mb-8">
                    Accessing mainframe control parameters requires elevated administrator privileges. Manual calibration offline in sandbox mode.
                  </p>
                  <Button className="neon-button px-8 h-12">Elevate Privileges</Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Right Sidebar (History Logs Overlay) */}
      <AnimatePresence>
        {isHistoryOpen && (
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-[450px] glass-panel-heavy z-[40] border-l border-white/10 flex flex-col shadow-[-40px_0_80px_rgba(0,0,0,0.8)]"
          >
            <div className="h-20 flex items-center justify-between px-6 border-b border-white/5">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-accent" />
                <h3 className="font-display font-bold uppercase tracking-wider text-accent text-lg">System Logs</h3>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsHistoryOpen(false)}
                className="text-muted-foreground hover:text-white"
              >
                <ChevronRight className="w-6 h-6" />
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar">
              <HistoryPanel />
            </div>

            <div className="p-6 bg-background/40 border-t border-white/5">
              <div className="flex flex-col gap-4">
                <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                  <span>Storage Utilization</span>
                  <span>14.2 GB / 50 GB</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "28%" }}
                    className="h-full bg-accent neon-border-accent"
                  />
                </div>
                <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 font-mono text-xs uppercase">
                  Archive All Logs
                </Button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Mobile Sidebar Trigger */}
      <Button
        variant="outline"
        size="icon"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="md:hidden fixed bottom-6 right-6 z-50 rounded-full w-14 h-14 bg-primary text-black border-none shadow-2xl"
      >
        <Menu className="w-6 h-6" />
      </Button>
    </div>
  );
}

function NavItem({ icon, label, active, onClick, collapsed }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void, collapsed?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300 group relative ${active
        ? "nav-item-active"
        : "text-muted-foreground hover:bg-white/5 hover:text-white"
        }`}
    >
      <div className={`transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110'}`}>
        {icon}
      </div>

      {!collapsed && (
        <motion.span
          initial={{ opacity: 0, x: -5 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-bold tracking-tight"
        >
          {label}
        </motion.span>
      )}

      {active && (
        <motion.div
          layoutId="nav-active-pill"
          className="absolute left-0 w-1 h-6 bg-primary rounded-r-full"
        />
      )}

      {active && (
        <div className="absolute inset-0 bg-primary/5 rounded-xl blur-[10px] opacity-50" />
      )}
    </button>
  );
}