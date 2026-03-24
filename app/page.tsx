"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Zap, Shield, Brain, HeartPulse } from "lucide-react";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-hero-mesh overflow-hidden">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-10 py-8 relative z-10">
        <div className="flex items-center gap-2 font-bold text-2xl tracking-tighter">
          <div className="w-8 h-8 bg-accent rounded flex items-center justify-center text-black">
             <Zap size={18} fill="currentColor" />
          </div>
          NEURODRIVE
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-white/60">
            <Link href="#" className="hover:text-white transition-colors">Technology</Link>
            <Link href="#" className="hover:text-white transition-colors">Safety</Link>
            <Link href="#" className="hover:text-white transition-colors">Pricing</Link>
        </div>
        <Link href="/auth/login">
            <Button variant="secondary" size="sm">Enter System</Button>
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative pt-20 pb-32 px-10 text-center">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
        >
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold tracking-widest uppercase mb-6">
                Next-Gen Automotive Intelligence
            </span>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent">
                Drive Smarter.<br />Breathe Deeper.
            </h1>
            <p className="max-w-2xl mx-auto text-xl text-white/50 mb-10 leading-relaxed">
                NeuroDrive monitors your cognitive load and emotional state in real-time, 
                automatically adjusting your driving environment to optimize mental performance.
            </p>
            <div className="flex justify-center gap-4">
                <Link href="/auth/signup">
                    <Button size="lg" className="h-16 px-10">Get Started Free</Button>
                </Link>
                <Button variant="ghost" size="lg" className="h-16">Watch Keynote</Button>
            </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-6 px-10 pb-20 max-w-7xl mx-auto">
        {[
          { icon: Brain, title: "Neural Monitoring", desc: "Advanced EEG integration monitors focus and fatigue levels." },
          { icon: Shield, title: "Proactive Safety", desc: "Automated interventions when stress levels exceed critical safety thresholds." },
          { icon: HeartPulse, title: "Biometric Sync", desc: "Real-time heart rate variability tracking through the steering interface." }
        ].map((feat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-8 border border-white/5"
          >
            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 text-accent">
                <feat.icon size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">{feat.title}</h3>
            <p className="text-white/40 leading-relaxed">{feat.desc}</p>
          </motion.div>
        ))}
      </section>
    </main>
  );
}