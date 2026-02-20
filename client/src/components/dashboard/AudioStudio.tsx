import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { AudioLines, Play, Pause, Download, Volume2, AudioWaveform } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export default function AudioStudio({ textToConvert }: { textToConvert: string }) {
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [audioReady, setAudioReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [voice, setVoice] = useState("nova");
  const { toast } = useToast();
  
  // AudioWaveform animation state
  const [bars, setBars] = useState<number[]>(Array(40).fill(10));
  const animationRef = useRef<number | null>(null);

  // Stop animation if audio finishes or unmounts
  useEffect(() => {
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  const animateWaveform = () => {
    setBars(prev => prev.map(() => Math.floor(Math.random() * 80) + 10));
    animationRef.current = requestAnimationFrame(animateWaveform);
  };

  const stopWaveform = () => {
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    setBars(Array(40).fill(10));
  };

  const handleSynthesize = () => {
    if (!textToConvert) {
      toast({
        title: "No Data",
        description: "Please generate text first before synthesizing audio.",
        variant: "destructive"
      });
      return;
    }

    setIsSynthesizing(true);
    setAudioReady(false);
    setIsPlaying(false);

    // Simulate synthesis API
    setTimeout(() => {
      setIsSynthesizing(false);
      setAudioReady(true);
      toast({
        title: "Synthesis Complete",
        description: `Neural audio payload ready using voice profile: ${voice.toUpperCase()}`,
      });
    }, 2000);
  };

  const togglePlayback = () => {
    if (isPlaying) {
      setIsPlaying(false);
      stopWaveform();
    } else {
      setIsPlaying(true);
      animateWaveform();
      // Auto stop after "audio" finishes
      setTimeout(() => {
        setIsPlaying(false);
        stopWaveform();
      }, 5000);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2 }}
      className="h-full"
    >
      <div className="glass-panel rounded-2xl p-6 h-full flex flex-col border border-white/5 neon-border-magenta">
        <div className="flex items-center gap-2 mb-6">
          <AudioLines className="w-6 h-6 text-secondary" />
          <h2 className="font-display font-semibold text-xl uppercase tracking-wider neon-text-magenta text-white">Audio Synthesizer</h2>
        </div>

        {/* Configuration */}
        <div className="space-y-6 mb-8">
          <div className="space-y-3">
            <label className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Voice Profile</label>
            <Select value={voice} onValueChange={setVoice}>
              <SelectTrigger className="w-full bg-background/50 border-white/10 text-white font-sans">
                <SelectValue placeholder="Select voice profile" />
              </SelectTrigger>
              <SelectContent className="bg-card border-white/10">
                <SelectItem value="nova">Nova (Female, Neutral)</SelectItem>
                <SelectItem value="echo">Echo (Male, Deep)</SelectItem>
                <SelectItem value="fable">Fable (Male, British)</SelectItem>
                <SelectItem value="onyx">Onyx (Male, Authoritative)</SelectItem>
                <SelectItem value="alloy">Alloy (Female, Warm)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="p-4 bg-background/30 rounded-xl border border-white/5">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-mono uppercase text-muted-foreground tracking-widest">Input Payload</span>
              <span className="text-[10px] font-mono text-secondary">{textToConvert.length} bytes</span>
            </div>
            <p className="text-sm font-sans text-white/70 line-clamp-3 italic">
              {textToConvert ? `"${textToConvert}"` : "Awaiting input payload..."}
            </p>
          </div>

          <Button 
            onClick={handleSynthesize} 
            disabled={isSynthesizing || !textToConvert}
            className="w-full bg-secondary/20 hover:bg-secondary/30 text-secondary border border-secondary/50 neon-button font-mono uppercase tracking-widest h-12"
            data-testid="button-synthesize"
          >
            {isSynthesizing ? "Synthesizing..." : "Generate Audio"}
          </Button>
        </div>

        {/* Playback Studio */}
        <div className={`mt-auto p-6 rounded-xl border transition-all duration-500 flex flex-col items-center justify-center ${audioReady ? 'bg-secondary/5 border-secondary/20 shadow-[inset_0_0_20px_rgba(255,0,60,0.05)]' : 'bg-background/20 border-white/5 opacity-50 grayscale'}`}>
          
          {/* AudioWaveform Visualization */}
          <div className="h-16 w-full flex items-center justify-center gap-1 mb-6 overflow-hidden">
            {bars.map((height, i) => (
              <div 
                key={i} 
                className="w-1.5 rounded-full transition-all duration-75 ease-out"
                style={{ 
                  height: `${height}%`,
                  backgroundColor: isPlaying ? 'var(--secondary)' : 'hsl(var(--muted))',
                  boxShadow: isPlaying ? '0 0 10px var(--secondary)' : 'none'
                }}
              />
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4 w-full justify-center">
            <Button 
              variant="outline" 
              size="icon" 
              className="rounded-full w-10 h-10 border-white/10 hover:bg-white/10"
              disabled={!audioReady}
            >
              <Volume2 className="w-4 h-4 text-muted-foreground" />
            </Button>
            
            <Button 
              onClick={togglePlayback}
              disabled={!audioReady}
              className={`rounded-full w-14 h-14 shadow-lg ${isPlaying ? 'bg-secondary/20 border border-secondary text-secondary hover:bg-secondary/30' : 'bg-white text-black hover:bg-white/90'}`}
              data-testid="button-play-audio"
            >
              {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
            </Button>
            
            <Button 
              variant="outline" 
              size="icon" 
              className="rounded-full w-10 h-10 border-white/10 hover:bg-white/10 text-muted-foreground hover:text-white"
              disabled={!audioReady}
            >
              <Download className="w-4 h-4" />
            </Button>
          </div>
          <div className="mt-4 text-[10px] font-mono text-muted-foreground uppercase tracking-widest text-center w-full">
            {audioReady ? 'Output Module Ready' : 'System Standby'}
          </div>
        </div>
      </div>
    </motion.div>
  );
}