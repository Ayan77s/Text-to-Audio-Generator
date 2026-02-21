import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AudioLines, Play, Pause, Download, Volume2,
  Mic2, Music, Waves, Activity, Zap,
  Settings2, Info, CheckCircle2, RefreshCw
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from "@/components/ui/tooltip";

const VOICES = [
  { id: "alloy", name: "Alloy", desc: "Warm & Versatile", icon: <Waves className="w-4 h-4" /> },
  { id: "echo", name: "Echo", desc: "Deep & Narrative", icon: <Mic2 className="w-4 h-4" /> },
  { id: "nova", name: "Nova", desc: "Professional & Sharp", icon: <Activity className="w-4 h-4" /> },
  { id: "onyx", name: "Onyx", desc: "Authoritative & Bold", icon: <Zap className="w-4 h-4" /> },
  { id: "shimmer", name: "Shimmer", desc: "Bright & Energetic", icon: <Music className="w-4 h-4" /> }
];

export default function AudioStudio({ textToConvert }: { textToConvert: string }) {
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [audioReady, setAudioReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [voice, setVoice] = useState("alloy");
  const [speed, setSpeed] = useState([1.0]);
  const [pitch, setPitch] = useState([1.0]);
  const [stability, setStability] = useState([0.5]);
  const { toast } = useToast();

  const [bars, setBars] = useState<number[]>(Array(30).fill(15));
  const animationRef = useRef<number | null>(null);

  const [currentAudioUrl, setCurrentAudioUrl] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const pollIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Cleanup effect
  useEffect(() => {
    return () => {
      if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
      }
    };
  }, []);

  useEffect(() => {
    if (isPlaying) {
      const animate = () => {
        setBars(prev => prev.map(() => Math.floor(Math.random() * 80) + 10));
        animationRef.current = requestAnimationFrame(animate);
      };
      animate();
    } else {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      setBars(Array(30).fill(15));
    }
  }, [isPlaying]);

  const handleSynthesize = async () => {
    if (!textToConvert) {
      toast({
        title: "Buffering Error",
        description: "Generate text response before initializing link.",
        variant: "destructive"
      });
      return;
    }

    setIsSynthesizing(true);
    setAudioReady(false);
    setIsPlaying(false);
    setCurrentAudioUrl(null);

    try {
      const response = await fetch("/api/audio/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inputText: textToConvert,
          voice,
          speed: speed[0],
          userId: "user-default"
        })
      });

      if (!response.ok) throw new Error("Synthesis failed");
      const { id } = await response.json();

      let attempts = 0;
      pollIntervalRef.current = setInterval(async () => {
        attempts++;
        if (attempts > 20) {
          if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
          setIsSynthesizing(false);
          toast({ title: "Timeout", description: "Neural link lost. Try again.", variant: "destructive" });
          return;
        }

        try {
          const res = await fetch(`/api/audio/generate/${id}`);
          if (!res.ok) return;
          const data = await res.json();

          if (data.status === "completed") {
            if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
            setCurrentAudioUrl(data.audioUrl);
            setIsSynthesizing(false);
            setAudioReady(true);

            // Auto-play the audio immediately after generation
            const audio = new Audio(data.audioUrl);
            audioRef.current = audio;
            audio.onplay = () => setIsPlaying(true);
            audio.onended = () => setIsPlaying(false);
            audio.onerror = () => {
              setIsPlaying(false);
              toast({ title: "Stream Error", description: "Audio signal corrupted.", variant: "destructive" });
            };
            audio.play().catch(err => {
              console.error("Autoplay failed:", err);
            });

            toast({ title: "Neural Link Ready", description: "Audio synthesized and playing." });
          }
        } catch (e) {
          console.error("Polling error:", e);
        }
      }, 1000);

    } catch (err) {
      console.error(err);
      setIsSynthesizing(false);
      toast({ title: "Link Error", description: "Terminal connection failed.", variant: "destructive" });
    }
  };

  const togglePlayback = () => {
    if (!audioReady || !currentAudioUrl) return;

    if (isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      setIsPlaying(false);
    } else {
      const audio = new Audio(currentAudioUrl);
      audioRef.current = audio;

      audio.onplay = () => setIsPlaying(true);
      audio.onended = () => setIsPlaying(false);
      audio.onerror = () => {
        setIsPlaying(false);
        toast({ title: "Stream Error", description: "Audio signal corrupted.", variant: "destructive" });
      };

      audio.play().catch(err => {
        console.error("Playback failed:", err);
        setIsPlaying(false);
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="h-full flex flex-col gap-6 min-h-[600px]"
    >
      <div className="glass-panel rounded-[2.5rem] p-8 border border-white/5 relative overflow-hidden flex-1 flex flex-col">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent"></div>

        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-accent/10 border border-accent/20">
              <AudioLines className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h2 className="font-display font-bold text-xl uppercase tracking-tight neon-text-accent">Audio Output</h2>
              <p className="text-[10px] font-mono text-muted-foreground uppercase opacity-50 tracking-widest">Neural Waveform Gen v4.2</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className={`font-mono text-[9px] uppercase px-3 py-1 ${audioReady ? 'border-accent/40 text-accent bg-accent/5' : 'border-white/10 text-muted-foreground'}`}>
              {audioReady ? 'Buffer Linked' : 'Standby'}
            </Badge>
          </div>
        </div>

        {/* Voice Selection Grid */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          {VOICES.map((v) => (
            <button
              key={v.id}
              onClick={() => setVoice(v.id)}
              className={`p-4 rounded-2xl border transition-all duration-300 text-left relative overflow-hidden group ${voice === v.id
                ? 'bg-accent/10 border-accent/40 shadow-lg shadow-accent/5'
                : 'bg-white/5 border-white/5 hover:border-white/20'
                }`}
            >
              <div className="flex items-center gap-3 relative z-10">
                <div className={`p-2 rounded-lg transition-colors ${voice === v.id ? 'bg-accent/20 text-accent' : 'bg-white/5 text-muted-foreground'}`}>
                  {v.icon}
                </div>
                <div>
                  <p className={`text-xs font-bold uppercase tracking-tight ${voice === v.id ? 'text-white' : 'text-slate-400'}`}>{v.name}</p>
                  <p className="text-[9px] font-mono text-muted-foreground uppercase opacity-40">{v.desc}</p>
                </div>
              </div>
              {voice === v.id && (
                <motion.div layoutId="voice-active" className="absolute top-3 right-3">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                </motion.div>
              )}
            </button>
          ))}
        </div>

        {/* Modulation System */}
        <div className="space-y-8 p-6 rounded-3xl bg-white/5 border border-white/5 mb-8">
          <div className="space-y-4">
            <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
              <div className="flex items-center gap-2">
                <Settings2 className="w-3 h-3" />
                <span>Synthesis Rate</span>
              </div>
              <span className="text-accent">{speed[0]}x</span>
            </div>
            <Slider value={speed} onValueChange={setSpeed} min={0.5} max={2.0} step={0.1} />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
              <div className="flex items-center gap-2">
                <Music className="w-3 h-3" />
                <span>Pitch Shift</span>
              </div>
              <span className="text-secondary">{pitch[0]}v</span>
            </div>
            <Slider value={pitch} onValueChange={setPitch} min={0.5} max={2.0} step={0.1} className="[&_[role=slider]]:bg-secondary" />
          </div>
        </div>

        <Button
          onClick={handleSynthesize}
          disabled={isSynthesizing || !textToConvert}
          className="w-full bg-accent/20 hover:bg-accent/30 text-accent border border-accent/50 neon-button-accent font-mono uppercase tracking-widest h-14 rounded-2xl group shadow-2xl relative overflow-hidden transition-all active:scale-[0.98]"
        >
          <AnimatePresence mode="wait">
            {isSynthesizing ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-center gap-2"
              >
                <RefreshCw className="w-5 h-5 animate-spin" />
                Processing Signal...
              </motion.div>
            ) : (
              <motion.div
                key="idle"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-center gap-2"
              >
                <Zap className="w-5 h-5 group-hover:animate-pulse" />
                Generate Audio
              </motion.div>
            )}
          </AnimatePresence>
        </Button>
      </div>

      {/* Neural Playback Interface */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className={`glass-panel rounded-[2.5rem] p-8 border transition-all duration-700 overflow-hidden relative ${audioReady
          ? 'border-accent/40 bg-accent/5 shadow-[inset_0_0_40px_rgba(0,245,255,0.05)]'
          : 'border-white/5 bg-white/2 opacity-30 grayscale pointer-events-none scale-95'
          }`}
      >
        <div className="flex flex-col items-center">
          {/* Waveform Visualizer */}
          <div className="h-24 w-full flex items-center justify-center gap-1.5 mb-8">
            {bars.map((h, i) => (
              <motion.div
                key={i}
                animate={{ height: `${h}%` }}
                transition={{ type: "spring", damping: 15, stiffness: 200 }}
                className={`w-2 rounded-full transition-colors duration-500 ${isPlaying ? 'bg-accent' : 'bg-white/10'}`}
                style={{
                  boxShadow: isPlaying ? '0 0 20px rgba(0, 245, 255, 0.5)' : 'none'
                }}
              />
            ))}
          </div>

          <div className="flex items-center gap-10 w-full justify-center relative">
            <button
              onClick={() => {
                setAudioReady(false);
                setCurrentAudioUrl(null);
                toast({ title: "Buffer Cleared", description: "Signal terminal reset." });
              }}
              className="text-muted-foreground hover:text-white transition-colors p-2"
            >
              <RefreshCw className="w-5 h-5" />
            </button>

            <button
              onClick={togglePlayback}
              className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-500 relative group overflow-hidden ${isPlaying
                ? 'bg-accent text-black scale-95 shadow-[0_0_50px_rgba(0,245,255,0.4)]'
                : 'bg-white text-black hover:scale-110 shadow-2xl'
                }`}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
            </button>

            <button className="text-muted-foreground hover:text-white transition-colors p-2">
              <Download className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-8 flex justify-between w-full px-6 text-[10px] font-mono text-muted-foreground uppercase tracking-[0.2em]">
            <div className="flex items-center gap-2">
              <Volume2 className="w-3 h-3" />
              <span>Output: Matrix-82</span>
            </div>
            <span className={isPlaying ? 'text-accent animate-pulse' : ''}>
              {isPlaying ? 'Streaming Data' : audioReady ? 'Link Stable' : 'Buffer Standby'}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}