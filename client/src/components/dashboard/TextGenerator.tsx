import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BrainCircuit, Cpu, Zap, Copy, CheckCircle2,
  Settings2, Sparkles, MessageSquarePlus,
  Trash2, Send, Terminal, Wand2, RefreshCcw
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const SUGGESTIONS = [
  "Write a cyberpunk short story set in Neo-Tokyo",
  "Explain quantum computing in the voice of a robot",
  "Generate a product description for a neural implant",
  "Create a futuristic marketing slogan for NeuroVoice"
];

export default function TextGenerator({ onGenerate }: { onGenerate: (prompt: string, text: string) => void }) {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [output, setOutput] = useState("");
  const [displayOutput, setDisplayOutput] = useState("");
  const [copied, setCopied] = useState(false);
  const [temp, setTemp] = useState([0.7]);
  const [tokens, setTokens] = useState([512]);
  const [tone, setTone] = useState("creative");
  const [model, setModel] = useState("gpt-4-turbo");
  const { toast } = useToast();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-expand textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [prompt]);

  // Streaming text animation effect
  useEffect(() => {
    if (output && !isGenerating) {
      let i = 0;
      setDisplayOutput("");
      const interval = setInterval(() => {
        if (i < output.length) {
          setDisplayOutput(prev => prev + output.charAt(i));
          i++;
        } else {
          clearInterval(interval);
        }
      }, 5); // Fast streaming speed
      return () => clearInterval(interval);
    }
  }, [output, isGenerating]);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast({
        title: "Input Required",
        description: "Please enter a prompt to initiate synthesis.",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    setOutput("");
    setDisplayOutput("");

    try {
      const response = await fetch("/api/text/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          temperature: temp[0],
          maxTokens: tokens[0],
          tone,
          model,
          userId: "default-user",
        }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.error || "Synthesis failed");

      // Poll for result
      let attempts = 0;
      const pollInterval = setInterval(async () => {
        attempts++;
        if (attempts > 60) {
          clearInterval(pollInterval);
          setIsGenerating(false);
          toast({ title: "Timeout", description: "Engine timed out.", variant: "destructive" });
          return;
        }

        try {
          const res = await fetch(`/api/text/generate/${data.id}`);
          const result = await res.json();

          if (result.status === "completed" && result.generatedText) {
            clearInterval(pollInterval);
            setOutput(result.generatedText);
            setDisplayOutput(result.generatedText);
            setIsGenerating(false);
            onGenerate(prompt, result.generatedText);
          }
        } catch (e) {
          console.error(e);
        }
      }, 500);

    } catch (error) {
      setIsGenerating(false);
      toast({
        title: "System Error",
        description: error instanceof Error ? error.message : "Unknown error",
        variant: "destructive"
      });
    }
  };

  const usePromptDirectly = () => {
    if (!prompt.trim()) {
      toast({
        title: "Input Empty",
        description: "Please enter some text in the neural input first.",
        variant: "destructive"
      });
      return;
    }
    setOutput(prompt);
    setDisplayOutput(prompt);
    onGenerate(prompt, prompt);
    toast({
      title: "Direct Input Linked",
      description: "Neural input bypassed AI and sent directly to output.",
    });
  };

  const handleOutputChange = (newVal: string) => {
    setOutput(newVal);
    setDisplayOutput(newVal);
    onGenerate(prompt, newVal);
  };

  const copyToClipboard = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    toast({ title: "Copied", description: "Data saved to clipboard." });
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePromptChange = (val: string) => {
    setPrompt(val);
    // Real-time binding: sync input directly to output and synthesis engine
    if (!isGenerating) {
      setOutput(val);
      setDisplayOutput(val);
      onGenerate(val, val);
    }
  };

  const clearPrompt = () => {
    setPrompt("");
    setOutput("");
    setDisplayOutput("");
    onGenerate("", "");
  };

  return (
    <div className="flex flex-col h-full gap-6">
      {/* Input Module */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel rounded-3xl p-8 border border-white/5 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full"></div>

        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
              <BrainCircuit className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="font-display font-bold text-lg uppercase tracking-tight neon-text">Neural Input</h2>
              <p className="text-[10px] font-mono text-muted-foreground uppercase">Cognitive Buffer v4.0</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={clearPrompt} className="h-8 w-8 text-muted-foreground hover:text-accent">
              <Trash2 className="w-4 h-4" />
            </Button>
            <div className="h-4 w-[1px] bg-white/10 mx-1"></div>
            <Badge variant="outline" className="font-mono text-[9px] border-primary/30 text-primary uppercase">
              Encoding...
            </Badge>
          </div>
        </div>

        <div className="relative mb-6">
          <textarea
            ref={textareaRef}
            placeholder="Type your command or prompt here..."
            className="w-full bg-white/5 border border-white/10 focus:border-primary/40 focus:ring-1 focus:ring-primary/20 rounded-2xl p-6 text-slate-200 font-sans text-lg placeholder:text-muted-foreground/30 transition-all outline-none resize-none min-h-[120px] scroll-smooth"
            value={prompt}
            onChange={(e) => handlePromptChange(e.target.value)}
          />
          <div className="absolute bottom-4 right-4 flex items-center gap-3">
            <AnimatePresence>
              {prompt.length > 0 && (
                <>
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    onClick={usePromptDirectly}
                    disabled={isGenerating}
                    title="Use this text directly for synthesis"
                    className="px-4 h-12 rounded-xl bg-secondary/20 hover:bg-secondary/30 text-secondary border border-secondary/30 flex items-center justify-center shadow-lg transition-all disabled:opacity-50 font-mono text-xs uppercase"
                  >
                    Use Prompt
                  </motion.button>
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    onClick={handleGenerate}
                    disabled={isGenerating}
                    title="Generate AI response from prompt"
                    className="w-12 h-12 rounded-xl bg-primary text-black flex items-center justify-center shadow-lg shadow-primary/20 hover:scale-105 transition-transform disabled:opacity-50"
                  >
                    {isGenerating ? <RefreshCcw className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                  </motion.button>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Suggestion Chips */}
        <div className="flex flex-wrap gap-2 mb-8">
          {SUGGESTIONS.map((s, idx) => (
            <button
              key={idx}
              onClick={() => setPrompt(s)}
              className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono uppercase text-slate-400 hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-all"
            >
              {s}
            </button>
          ))}
        </div>

        {/* Parameter Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 rounded-2xl bg-white/5 border border-white/5">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Settings2 className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Creativity</span>
              </div>
              <span className="text-xs font-mono font-bold text-primary">{temp[0]}</span>
            </div>
            <Slider
              value={temp}
              onValueChange={setTemp}
              max={1}
              step={0.1}
              className="[&_[role=slider]]:bg-primary"
            />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Length (Tokens)</span>
              </div>
              <span className="text-xs font-mono font-bold text-secondary">{tokens[0]}</span>
            </div>
            <Slider
              value={tokens}
              onValueChange={setTokens}
              max={1024}
              step={128}
              className="[&_[role=slider]]:bg-secondary"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground ml-1">Output Tone</label>
            <Select value={tone} onValueChange={setTone}>
              <SelectTrigger className="bg-white/5 border-white/10 h-10 font-mono text-xs uppercase rounded-xl">
                <SelectValue placeholder="Select tone" />
              </SelectTrigger>
              <SelectContent className="bg-[#111] border-white/10 text-white font-mono uppercase text-xs">
                <SelectItem value="creative">Creative / Visionary</SelectItem>
                <SelectItem value="technical">Technical / Logic</SelectItem>
                <SelectItem value="casual">Casual / Fluid</SelectItem>
                <SelectItem value="urgent">Urgent / Alert</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground ml-1">Neural Model</label>
            <Select value={model} onValueChange={setModel}>
              <SelectTrigger className="bg-white/5 border-white/10 h-10 font-mono text-xs uppercase rounded-xl">
                <SelectValue placeholder="Select model" />
              </SelectTrigger>
              <SelectContent className="bg-[#111] border-white/10 text-white font-mono uppercase text-xs">
                <SelectItem value="gpt-4-turbo">GPT-4 Turbo (Balanced)</SelectItem>
                <SelectItem value="claude-3-opus">Claude 3 Opus (Advanced)</SelectItem>
                <SelectItem value="gemini-pro">Gemini Pro (Speed)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </motion.div>

      {/* Console Output Module */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-panel rounded-3xl p-8 border border-white/5 flex-1 flex flex-col min-h-[400px]"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${output ? 'bg-secondary/10 border border-secondary/20' : 'bg-white/5 border border-white/10'}`}>
              <Terminal className={`w-5 h-5 ${output ? 'text-secondary' : 'text-muted-foreground'}`} />
            </div>
            <div>
              <h2 className="font-display font-bold text-lg uppercase tracking-tight">Mainframe Console</h2>
              <p className="text-[10px] font-mono text-muted-foreground uppercase">Response Stream v1.2</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={copyToClipboard}
              disabled={!output}
              className="h-10 w-10 text-muted-foreground hover:bg-white/5 rounded-xl transition-all"
            >
              {copied ? <CheckCircle2 className="w-5 h-5 text-primary" /> : <Copy className="w-5 h-5" />}
            </Button>
            <Button variant="ghost" size="icon" className="h-10 w-10 text-muted-foreground hover:bg-white/5 rounded-xl">
              <Wand2 className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="flex-1 bg-[#05070A] rounded-2xl border border-white/5 p-8 relative group overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-secondary/30 to-transparent"></div>

          <div className="h-full overflow-y-auto no-scrollbar scroll-smooth">
            {!output && !isGenerating ? (
              <div className="h-full flex flex-col items-center justify-center opacity-20 group-hover:opacity-30 transition-opacity">
                <Sparkles className="w-16 h-16 mb-6 text-muted-foreground" />
                <p className="font-mono text-sm uppercase tracking-[0.4em] text-center">Neural Pipeline Idle</p>
                <p className="font-mono text-[10px] uppercase mt-2">Initialize synthesis to stream data</p>
              </div>
            ) : (
              <div className="h-full font-sans leading-relaxed text-slate-300 text-lg whitespace-pre-wrap relative flex flex-col">
                <textarea
                  className="flex-1 w-full bg-transparent border-none outline-none resize-none no-scrollbar text-slate-300 placeholder:text-muted-foreground/30"
                  value={displayOutput}
                  onChange={(e) => handleOutputChange(e.target.value)}
                  placeholder="Generated text will appear here. You can also edit it..."
                />
                {isGenerating && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="absolute bottom-8 right-8 w-2.5 h-6 bg-secondary"
                  />
                )}
              </div>
            )}
          </div>

          {/* Glass Overlay on Bottom for Fade Effect */}
          <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-[#05070A] to-transparent pointer-events-none"></div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-6 h-6 rounded-full border border-[#0B0F19] bg-white/10 flex items-center justify-center">
                  <div className="w-1 h-1 rounded-full bg-primary/40 animate-pulse"></div>
                </div>
              ))}
            </div>
            <span className="text-[10px] font-mono text-muted-foreground uppercase">Processing Entities Active</span>
          </div>
          <div className="font-mono text-[10px] text-muted-foreground opacity-50">
            {displayOutput.length} chars synthesized
          </div>
        </div>
      </motion.div>
    </div>
  );
}