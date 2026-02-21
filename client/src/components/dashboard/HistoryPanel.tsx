import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Clock, Play, Download, MoreVertical,
  Loader2, History, Database, Cpu, Globe,
  Copy, Reply, Trash2, ShieldCheck, Zap
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import type { AudioGeneration, TextGeneration } from "@shared/schema";

export default function HistoryPanel() {
  const [audioHistory, setAudioHistory] = useState<AudioGeneration[]>([]);
  const [textHistory, setTextHistory] = useState<TextGeneration[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const userId = "default-user";

  useEffect(() => {
    const fetchHistory = async () => {
      setLoading(true);
      try {
        const [audioRes, textRes] = await Promise.all([
          fetch(`/api/audio/history/${userId}`),
          fetch(`/api/text/history/${userId}`),
        ]);

        if (audioRes.ok) setAudioHistory(await audioRes.json());
        if (textRes.ok) setTextHistory(await textRes.json());
      } catch (error) {
        console.error("Failed to fetch history:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
    const interval = setInterval(fetchHistory, 10000); // Polling every 10s
    return () => clearInterval(interval);
  }, []);

  const filteredAudio = audioHistory.filter(item =>
    item.inputText.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.voice.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredText = textHistory.filter(item =>
    item.prompt.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.model.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (date: Date | string | null) => {
    if (!date) return "";
    return new Date(date).toLocaleString("en-US", {
      month: "short", day: "numeric", hour: "2-digit", minute: "2-digit"
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-full flex flex-col bg-background/20 backdrop-blur-xl"
    >
      {/* Header */}
      <div className="p-6 border-b border-white/5 space-y-4 bg-white/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-primary animate-pulse" />
            <h2 className="font-display font-bold text-lg uppercase tracking-wider neon-text-blue">Neural Archive</h2>
          </div>
          <Badge variant="outline" className="font-mono text-[9px] border-primary/20 text-primary">
            Encrypted Sync Active
          </Badge>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search record frequency..."
            className="pl-10 bg-black/40 border-white/10 font-mono text-xs h-10 rounded-xl focus:border-primary/50 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <Tabs defaultValue="audio" className="flex-1 flex flex-col overflow-hidden">
        <div className="px-6 bg-white/5 border-b border-white/5">
          <TabsList className="w-full bg-transparent p-0 justify-start gap-6 h-12">
            <TabsTrigger
              value="audio"
              className="data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 h-12 font-mono text-xs uppercase tracking-widest"
            >
              Audio Logs
            </TabsTrigger>
            <TabsTrigger
              value="text"
              className="data-[state=active]:bg-transparent data-[state=active]:text-secondary data-[state=active]:border-b-2 data-[state=active]:border-secondary rounded-none px-0 h-12 font-mono text-xs uppercase tracking-widest"
            >
              Text Cycles
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="audio" className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar mt-0">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-64 opacity-50">
              <Loader2 className="w-8 h-8 animate-spin text-primary mb-2" />
              <p className="text-[10px] font-mono uppercase tracking-widest">Accessing Data Bank...</p>
            </div>
          ) : filteredAudio.length > 0 ? (
            <AnimatePresence>
              {filteredAudio.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass-panel p-4 rounded-2xl border border-white/5 hover:border-primary/30 transition-all group relative overflow-hidden"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-[8px] font-mono py-0 h-4 border-primary/30 text-primary">
                          V-{item.voice.toUpperCase()}
                        </Badge>
                        <span className="text-[9px] font-mono text-muted-foreground uppercase">{formatDate(item.createdAt)}</span>
                      </div>
                      <p className="text-sm font-sans text-white/90 line-clamp-2 pr-6 italic">
                        "{item.inputText}"
                      </p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-6 w-6 rounded-lg -mr-2 text-muted-foreground hover:text-white">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="bg-black/90 border-white/10 text-xs font-mono uppercase">
                        <DropdownMenuItem className="gap-2 focus:bg-primary/20 focus:text-primary">
                          <Reply className="w-3 h-3" /> Reuse Prompt
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2 focus:bg-primary/20 focus:text-primary text-secondary">
                          <Download className="w-3 h-3" /> Sync to Local
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2 focus:bg-destructive/20 text-destructive">
                          <Trash2 className="w-3 h-3" /> Purge Record
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Button size="sm" variant="outline" className="h-7 rounded-full px-3 text-[10px] font-mono border-white/10 hover:bg-white/10">
                        <Play className="w-3 h-3 mr-1.5 fill-current" /> Playback
                      </Button>
                      <span className="text-[9px] font-mono text-muted-foreground">ID: {item.id.slice(0, 8)}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                      <span className="text-[9px] font-mono text-emerald-500 uppercase">Synchronized</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          ) : (
            <EmptyState message="No Audio Fragments Distributed" />
          )}
        </TabsContent>

        <TabsContent value="text" className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar mt-0">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-64 opacity-50">
              <Loader2 className="w-8 h-8 animate-spin text-secondary mb-2" />
              <p className="text-[10px] font-mono uppercase tracking-widest">Decrypting Streams...</p>
            </div>
          ) : filteredText.length > 0 ? (
            <AnimatePresence>
              {filteredText.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass-panel p-4 rounded-2xl border border-white/5 hover:border-secondary/30 transition-all group relative overflow-hidden"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-[8px] font-mono py-0 h-4 border-secondary/30 text-secondary">
                          {item.model.toUpperCase()}
                        </Badge>
                        <span className="text-[9px] font-mono text-muted-foreground uppercase">{formatDate(item.createdAt)}</span>
                      </div>
                      <p className="text-sm font-sans text-white/90 line-clamp-2 pr-6">
                        {item.prompt}
                      </p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-6 w-6 rounded-lg -mr-2 text-muted-foreground hover:text-white">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="bg-black/90 border-white/10 text-xs font-mono uppercase">
                        <DropdownMenuItem className="gap-2 focus:bg-secondary/20 focus:text-secondary">
                          <Copy className="w-3 h-3" /> Map to Clipboard
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2 focus:bg-secondary/20 focus:text-secondary">
                          <Reply className="w-3 h-3" /> Rerun Cycle
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2 focus:bg-destructive/20 text-destructive">
                          <Trash2 className="w-3 h-3" /> Purge Record
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-white/5">
                    <div className="flex items-center gap-4">
                      <div className="text-[9px] font-mono text-muted-foreground uppercase flex items-center gap-1.5">
                        <Cpu className="w-3 h-3" />
                        {(item.generatedText?.length || 0) / 4} TKNS
                      </div>
                      <div className="text-[9px] font-mono text-muted-foreground uppercase flex items-center gap-1.5">
                        <Zap className="w-3 h-3" />
                        {Number(item.temperature || 0.7).toFixed(1)} TEMP
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3 h-3 text-secondary" />
                      <span className="text-[9px] font-mono text-secondary uppercase tracking-tighter">Verified</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          ) : (
            <EmptyState message="No Text Cycles Recorded" />
          )}
        </TabsContent>
      </Tabs>

      {/* Footer Status */}
      <div className="p-4 border-t border-white/5 bg-black/40 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex -space-x-1.5">
            {[1, 2, 3].map(i => (
              <div key={i} className="w-4 h-4 rounded-full border border-black bg-white/10 flex items-center justify-center text-[6px] font-bold">
                U
              </div>
            ))}
          </div>
          <span className="text-[8px] font-mono text-muted-foreground uppercase">3 Global Handlers Online</span>
        </div>
        <div className="flex items-center gap-2">
          <Globe className="w-3 h-3 text-primary animate-pulse" />
          <span className="text-[8px] font-mono text-primary uppercase">Sector: 7G-V</span>
        </div>
      </div>
    </motion.div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-64 opacity-20 border-2 border-dashed border-white/5 rounded-3xl m-2">
      <History className="w-12 h-12 mb-4" />
      <p className="text-[10px] font-mono uppercase tracking-[0.2em]">{message}</p>
    </div>
  );
}