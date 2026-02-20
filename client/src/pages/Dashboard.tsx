import { useState } from "react";
import { Link } from "wouter";
import { Mic2, MessageSquare, History, Settings, LogOut, Hexagon } from "lucide-react";
import TextGenerator from "@/components/dashboard/TextGenerator";
import AudioStudio from "@/components/dashboard/AudioStudio";
import HistoryPanel from "@/components/dashboard/HistoryPanel";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<"generate" | "history" | "settings">("generate");
  const [generatedText, setGeneratedText] = useState("");

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row overflow-hidden font-sans">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 glass-panel border-r border-white/5 flex flex-col z-20 shrink-0">
        <div className="h-16 flex items-center px-6 border-b border-white/5">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer group">
              <div className="relative flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 neon-border">
                <Mic2 className="w-3 h-3 text-primary" />
              </div>
              <span className="font-display font-bold text-lg tracking-wider">
                NEURO<span className="text-primary">VOICE</span>
              </span>
            </div>
          </Link>
        </div>

        <nav className="flex-1 py-6 px-4 space-y-2 font-mono uppercase text-xs tracking-widest">
          <NavItem 
            icon={<MessageSquare className="w-4 h-4" />} 
            label="Studio" 
            active={activeTab === "generate"} 
            onClick={() => setActiveTab("generate")} 
          />
          <NavItem 
            icon={<History className="w-4 h-4" />} 
            label="History" 
            active={activeTab === "history"} 
            onClick={() => setActiveTab("history")} 
          />
          <div className="pt-4 pb-2 px-3 text-muted-foreground/50 text-[10px]">System</div>
          <NavItem 
            icon={<Settings className="w-4 h-4" />} 
            label="Settings" 
            active={activeTab === "settings"} 
            onClick={() => setActiveTab("settings")} 
          />
        </nav>

        <div className="p-4 border-t border-white/5">
          <div className="glass-panel p-4 rounded-xl flex items-center gap-3 border border-white/5">
            <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
              <Hexagon className="w-4 h-4 text-accent" />
            </div>
            <div className="flex-1 truncate">
              <p className="text-xs font-mono truncate">USER_7849</p>
              <p className="text-[10px] text-primary flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block"></span>
                PRO TIER
              </p>
            </div>
            <LogOut className="w-4 h-4 text-muted-foreground hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 relative h-screen overflow-y-auto grid-lines">
        {/* Glow effects */}
        <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
        <div className="fixed bottom-0 left-[20%] w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none z-0"></div>

        <div className="p-6 md:p-8 relative z-10 max-w-6xl mx-auto h-full flex flex-col">
          <header className="mb-8 flex justify-between items-end">
            <div>
              <h1 className="text-3xl font-display font-bold tracking-tight uppercase">
                {activeTab === "generate" && "Synthesis Studio"}
                {activeTab === "history" && "Data Logs"}
                {activeTab === "settings" && "System Config"}
              </h1>
              <p className="text-muted-foreground font-mono text-xs uppercase tracking-widest mt-1">
                {activeTab === "generate" && "Text & Audio Generation Protocol"}
                {activeTab === "history" && "Previous generation outputs"}
                {activeTab === "settings" && "Model and application parameters"}
              </p>
            </div>
            
            <div className="hidden md:flex items-center gap-3 glass-panel px-4 py-2 rounded-full border border-primary/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="font-mono text-xs text-primary uppercase">Nodes Active</span>
            </div>
          </header>

          {activeTab === "generate" && (
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 pb-8">
              <TextGenerator onGenerate={(text) => setGeneratedText(text)} />
              <AudioStudio textToConvert={generatedText} />
            </div>
          )}

          {activeTab === "history" && (
            <div className="flex-1 pb-8">
              <HistoryPanel />
            </div>
          )}
          
          {activeTab === "settings" && (
            <div className="flex-1 pb-8 glass-panel p-8 rounded-2xl flex items-center justify-center">
              <p className="text-muted-foreground font-mono uppercase tracking-widest text-sm">Configuration panel offline in mockup mode</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
        active 
          ? "bg-primary/10 text-primary border border-primary/20 neon-border shadow-[inset_0_0_10px_rgba(0,240,255,0.05)]" 
          : "text-muted-foreground hover:bg-white/5 hover:text-white border border-transparent"
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}