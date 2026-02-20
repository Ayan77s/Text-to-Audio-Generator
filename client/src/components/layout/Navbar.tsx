import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Mic2, Sparkles, AudioLines } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-white/5 h-16 px-6 flex items-center justify-between">
      <Link href="/">
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 neon-border">
            <Mic2 className="w-4 h-4 text-primary" />
          </div>
          <span className="font-display font-bold text-xl tracking-wider">
            NEURO<span className="text-primary neon-text">VOICE</span>
          </span>
        </div>
      </Link>

      <div className="hidden md:flex items-center gap-8 font-mono text-sm uppercase tracking-widest">
        <Link href="/">
          <span className="text-muted-foreground hover:text-white transition-colors cursor-pointer">Platform</span>
        </Link>
        <Link href="#features">
          <span className="text-muted-foreground hover:text-white transition-colors cursor-pointer">Features</span>
        </Link>
        <Link href="/dashboard">
          <span className="text-primary hover:text-white transition-colors cursor-pointer flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            Studio
          </span>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <Link href="/dashboard">
          <Button variant="outline" className="hidden sm:flex border-primary/30 text-primary hover:bg-primary/10 hover:text-primary font-mono tracking-widest uppercase neon-button">
            Launch App
          </Button>
        </Link>
      </div>
    </nav>
  );
}