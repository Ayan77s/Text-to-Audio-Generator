import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Mic2, Sparkles, Play, ArrowRight, Activity, Cpu, AudioLines } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import heroBg from "@/assets/images/hero-bg.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden font-sans">
      <Navbar />

      {/* Hero Section */}
      <main className="relative pt-24 pb-32 lg:pt-36 lg:pb-40">
        {/* Background elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background/80 z-10"></div>
          <img src={heroBg} alt="Cyberpunk Background" className="w-full h-full object-cover opacity-40 mix-blend-screen" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent z-10"></div>
          
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 mix-blend-screen pointer-events-none"></div>
          <div className="absolute bottom-0 right-1/4 w-[600px] h-[400px] bg-secondary/15 rounded-full blur-[150px] translate-x-1/2 translate-y-1/4 mix-blend-screen pointer-events-none"></div>
        </div>

        <div className="container relative z-20 px-4 md:px-6 mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-primary/30 text-primary text-xs font-mono tracking-widest mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              V 2.0 PROTOCOL ONLINE
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-display font-black tracking-tight mb-6 leading-tight"
            >
              SYNTHESIZE <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary neon-text">
                INTELLIGENCE
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto font-light leading-relaxed"
            >
              The ultimate AI text and audio generation platform. Transform thoughts into reality with our next-generation neural engine and hyper-realistic voice synthesis.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/dashboard">
                <Button size="lg" className="h-14 px-8 text-base font-mono uppercase tracking-widest bg-primary text-primary-foreground hover:bg-primary/90 neon-border w-full sm:w-auto">
                  <Sparkles className="mr-2 h-5 w-5" />
                  Enter Studio
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="h-14 px-8 text-base font-mono uppercase tracking-widest border-white/10 hover:bg-white/5 w-full sm:w-auto neon-button glass-panel">
                <Play className="mr-2 h-5 w-5 text-secondary" />
                Listen Demo
              </Button>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Features grid */}
      <section id="features" className="py-24 relative z-10 border-t border-white/5 bg-background grid-lines">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">SYSTEM <span className="text-primary">CAPABILITIES</span></h2>
            <p className="text-muted-foreground font-mono uppercase tracking-widest text-sm">Deploying advanced neural networks</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <FeatureCard 
              icon={<Cpu className="w-8 h-8 text-primary" />}
              title="Cognitive Text Gen"
              description="Access powerful LLMs including FLAN-T5 and GPT architectures for creative writing and logical reasoning."
              delay={0}
            />
            <FeatureCard 
              icon={<AudioLines className="w-8 h-8 text-secondary" />}
              title="Neural Voice TTS"
              description="Convert generated text into ultra-realistic human speech with emotion control and pacing adjustments."
              delay={0.1}
            />
            <FeatureCard 
              icon={<Activity className="w-8 h-8 text-accent" />}
              title="Real-time Processing"
              description="Experience instantaneous generation with our distributed computing nodes and low-latency API architecture."
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 bg-background/50 relative z-10">
        <div className="container mx-auto px-6 text-center text-muted-foreground font-mono text-xs uppercase tracking-widest">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Mic2 className="w-4 h-4 text-primary" />
            <span className="font-display font-bold text-white tracking-wider text-base">
              NEURO<span className="text-primary">VOICE</span>
            </span>
          </div>
          <p>© 2026 NEUROVOICE AI STUDIO. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, delay }: { icon: React.ReactNode, title: string, description: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="glass-panel p-8 rounded-2xl border-t border-l border-white/10 hover:-translate-y-2 transition-transform duration-300 group"
    >
      <div className="w-16 h-16 rounded-xl bg-background/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/5 shadow-inner">
        {icon}
      </div>
      <h3 className="text-xl font-display font-semibold mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </motion.div>
  );
}