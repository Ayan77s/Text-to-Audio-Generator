import { useState } from "react";
import { motion } from "framer-motion";
import { BrainCircuit, Cpu, Zap, Copy, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";

export default function TextGenerator({ onGenerate }: { onGenerate: (text: string) => void }) {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);
  const [temp, setTemp] = useState([0.7]);
  const [tokens, setTokens] = useState([256]);
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!prompt.trim()) {
      toast({
        title: "Input Required",
        description: "Please enter a prompt to generate text.",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    setOutput("");
    
    // Simulate API call and streaming response
    setTimeout(() => {
      const mockResponse = `Based on your parameters (Temp: ${temp[0]}, Tokens: ${tokens[0]}), the neural network has processed your request. \n\nThis is a simulated response for the NeuroVoice platform. In a production environment, this would be connected to a HuggingFace Transformer model like FLAN-T5 or GPT-2 via the FastAPI backend. \n\nThe futuristic interface is designed to make interaction with complex AI models intuitive and visually striking.`;
      
      let i = 0;
      const interval = setInterval(() => {
        setOutput((prev) => prev + mockResponse.charAt(i));
        i++;
        if (i >= mockResponse.length) {
          clearInterval(interval);
          setIsGenerating(false);
          onGenerate(mockResponse);
        }
      }, 20); // typing speed
    }, 1000);
  };

  const copyToClipboard = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    toast({
      title: "Data Copied",
      description: "Text payload saved to clipboard.",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Input Panel */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel rounded-2xl p-6 flex flex-col gap-4 border border-white/5"
      >
        <div className="flex items-center gap-2 mb-2">
          <BrainCircuit className="w-5 h-5 text-primary" />
          <h2 className="font-display font-semibold text-lg uppercase tracking-wider">Neural Prompt Input</h2>
        </div>

        <Textarea
          placeholder="Enter parameters for the cognitive engine..."
          className="min-h-[120px] bg-background/50 border-white/10 focus-visible:ring-primary/50 font-sans resize-none rounded-xl"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          data-testid="input-prompt"
        />

        <div className="grid grid-cols-2 gap-6 mt-2">
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs font-mono uppercase text-muted-foreground">
              <span>Temperature</span>
              <span className="text-primary">{temp[0]}</span>
            </div>
            <Slider 
              value={temp} 
              onValueChange={setTemp} 
              max={1} 
              step={0.1}
              className="[&_[role=slider]]:border-primary [&_[role=slider]]:bg-primary"
            />
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs font-mono uppercase text-muted-foreground">
              <span>Max Tokens</span>
              <span className="text-primary">{tokens[0]}</span>
            </div>
            <Slider 
              value={tokens} 
              onValueChange={setTokens} 
              max={1024} 
              step={64}
              className="[&_[role=slider]]:border-primary [&_[role=slider]]:bg-primary"
            />
          </div>
        </div>

        <Button 
          onClick={handleGenerate} 
          disabled={isGenerating}
          className="w-full mt-4 bg-primary/20 hover:bg-primary/30 text-primary border border-primary/50 neon-button font-mono uppercase tracking-widest h-12"
          data-testid="button-generate-text"
        >
          {isGenerating ? (
            <span className="flex items-center gap-2">
              <Zap className="w-4 h-4 animate-pulse" />
              Processing Data...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Cpu className="w-4 h-4" />
              Initialize Generation
            </span>
          )}
        </Button>
      </motion.div>

      {/* Output Panel */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-panel rounded-2xl p-6 flex-1 flex flex-col border border-white/5 relative overflow-hidden"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${output ? 'bg-primary neon-border' : 'bg-muted'}`}></div>
            <h2 className="font-display font-semibold text-lg uppercase tracking-wider text-muted-foreground">Console Output</h2>
          </div>
          
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={copyToClipboard}
            disabled={!output}
            className="h-8 w-8 p-0 text-muted-foreground hover:text-white rounded-lg"
          >
            {copied ? <CheckCircle2 className="w-4 h-4 text-primary" /> : <Copy className="w-4 h-4" />}
          </Button>
        </div>

        <div className="flex-1 bg-background/40 rounded-xl border border-white/5 p-4 overflow-y-auto relative">
          {!output && !isGenerating && (
            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/50 font-mono text-sm uppercase tracking-widest">
              Awaiting Input Payload
            </div>
          )}
          
          <div className="font-sans leading-relaxed text-sm whitespace-pre-wrap">
            {output}
            {isGenerating && <span className="inline-block w-2 h-4 bg-primary ml-1 animate-pulse" />}
          </div>
        </div>
      </motion.div>
    </div>
  );
}