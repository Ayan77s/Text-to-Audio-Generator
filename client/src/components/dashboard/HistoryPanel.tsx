import { motion } from "framer-motion";
import { Search, Clock, Play, Download, MoreVertical } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const mockHistory = [
  { id: "gen-001", date: "2026-02-20", time: "14:23:05", prompt: "Write a short intro for an AI voice product.", voice: "Nova", length: "12s" },
  { id: "gen-002", date: "2026-02-20", time: "11:45:12", prompt: "Explain quantum computing simply.", voice: "Echo", length: "45s" },
  { id: "gen-003", date: "2026-02-19", time: "09:12:33", prompt: "Greeting message for cyber-hotel.", voice: "Alloy", length: "08s" },
  { id: "gen-004", date: "2026-02-18", time: "16:55:01", prompt: "System failure warning announcement.", voice: "Onyx", length: "15s" },
  { id: "gen-005", date: "2026-02-15", time: "08:30:22", prompt: "Morning meditation sequence.", voice: "Fable", length: "1m 20s" },
];

export default function HistoryPanel() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="glass-panel rounded-2xl border border-white/5 overflow-hidden flex flex-col h-full"
    >
      <div className="p-6 border-b border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
        <h2 className="font-display font-semibold text-lg uppercase tracking-wider">Generation Logs</h2>
        
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search records..." 
            className="pl-9 bg-background/50 border-white/10 font-mono text-sm h-9"
          />
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-background/40 font-mono text-xs uppercase text-muted-foreground tracking-widest border-b border-white/5">
              <th className="py-3 px-6 font-medium">Record ID</th>
              <th className="py-3 px-6 font-medium hidden sm:table-cell">Timestamp</th>
              <th className="py-3 px-6 font-medium">Prompt Snippet</th>
              <th className="py-3 px-6 font-medium hidden md:table-cell">Profile</th>
              <th className="py-3 px-6 font-medium hidden sm:table-cell">Duration</th>
              <th className="py-3 px-6 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 font-sans text-sm">
            {mockHistory.map((item, i) => (
              <motion.tr 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                key={item.id} 
                className="hover:bg-white/5 transition-colors group"
              >
                <td className="py-4 px-6 font-mono text-xs text-primary">{item.id}</td>
                <td className="py-4 px-6 hidden sm:table-cell text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {item.date} <span className="opacity-50 ml-1">{item.time}</span>
                  </div>
                </td>
                <td className="py-4 px-6 max-w-[200px] truncate" title={item.prompt}>{item.prompt}</td>
                <td className="py-4 px-6 hidden md:table-cell">
                  <span className="px-2 py-1 bg-white/5 rounded text-xs border border-white/10">{item.voice}</span>
                </td>
                <td className="py-4 px-6 hidden sm:table-cell text-muted-foreground">{item.length}</td>
                <td className="py-4 px-6 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-secondary/20 hover:text-secondary">
                      <Play className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-primary/20 hover:text-primary">
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 hidden sm:inline-flex">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="p-4 border-t border-white/5 bg-background/20 flex items-center justify-between text-xs font-mono text-muted-foreground uppercase tracking-widest">
        <span>Showing 5 of 124 records</span>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-7 text-[10px] border-white/10" disabled>PREV</Button>
          <Button variant="outline" size="sm" className="h-7 text-[10px] border-white/10">NEXT</Button>
        </div>
      </div>
    </motion.div>
  );
}