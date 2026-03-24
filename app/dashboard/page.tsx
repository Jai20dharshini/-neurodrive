"use client";
import { Card } from "@/components/ui/Card";
import { StressMeter } from "@/components/dashboard/StressMeter";
import { MoodChart } from "@/components/dashboard/MoodChart";
import { Sidebar } from "@/components/shared/Sidebar";
import { Navbar } from "@/components/shared/Navbar";
import { motion } from "framer-motion";
import { Brain, Wind, Music, AlertCircle } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 flex flex-col">
        <Navbar />
        <div className="p-8 space-y-8">
          {/* Header */}
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">System Overview</h1>
              <p className="text-white/40">Vehicle ID: ND-7742 • Active Session: 0h 42m</p>
            </div>
            <div className="flex gap-2">
                <div className="px-4 py-2 bg-green-500/10 border border-green-500/20 text-green-500 rounded-lg text-sm flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    Biometrics Connected
                </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Live Stress */}
            <Card className="flex flex-col items-center justify-center py-10">
               <StressMeter value={32} />
               <div className="mt-6 text-center">
                  <p className="text-white/60 text-sm">Condition: <span className="text-accent font-bold">Optimal</span></p>
                  <p className="text-[10px] text-white/20 mt-1 uppercase">Next analysis in 45s</p>
               </div>
            </Card>

            {/* Recommendations */}
            <Card className="lg:col-span-2">
               <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                  <Brain size={20} className="text-accent" />
                  AI Cognitive Suggestions
               </h3>
               <div className="space-y-4">
                  {[
                    { icon: Wind, title: "Breathing Exercise", desc: "Your heart rate is slightly elevated. Start 4-7-8 breathing?", color: "text-blue-400" },
                    { icon: Music, title: "Ambient Shift", desc: "Detected fatigue. Switched to 'Aero' soundscape for alertness.", color: "text-purple-400" },
                    { icon: AlertCircle, title: "Hydration Alert", desc: "It's been 2 hours since your last break. Coffee nearby?", color: "text-orange-400" }
                  ].map((rec, i) => (
                    <motion.div 
                      key={i}
                      whileHover={{ x: 5 }}
                      className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 cursor-pointer"
                    >
                      <div className={`p-3 rounded-xl bg-white/5 ${rec.color}`}>
                        <rec.icon size={20} />
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-sm">{rec.title}</p>
                        <p className="text-xs text-white/50">{rec.desc}</p>
                      </div>
                    </motion.div>
                  ))}
               </div>
            </Card>

            {/* Charts */}
            <Card className="lg:col-span-3">
               <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg font-bold">Stress Trends (Weekly)</h3>
                  <select className="bg-transparent text-sm text-white/40 focus:outline-none">
                     <option>Last 7 Days</option>
                     <option>Last 30 Days</option>
                  </select>
               </div>
               <MoodChart />
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}