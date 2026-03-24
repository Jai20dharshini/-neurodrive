"use client";
import { Sidebar } from "@/components/shared/Sidebar";
import { Navbar } from "@/components/shared/Navbar";
import { Card } from "@/components/ui/Card";
import { MoodChart } from "@/components/dashboard/MoodChart";
import { Activity, Zap, Heart, Brain } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 flex flex-col">
        <Navbar />
        <div className="p-8 space-y-8">
          <h1 className="text-3xl font-bold tracking-tight">Biometric Deep-Dive</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { label: "Avg Stress", val: "34%", icon: Activity, color: "text-blue-400" },
              { label: "Focus Score", val: "88/100", icon: Brain, color: "text-purple-400" },
              { label: "Resting HR", val: "62 BPM", icon: Heart, color: "text-red-400" },
              { label: "Neural Load", val: "Low", icon: Zap, color: "text-accent" },
            ].map((stat, i) => (
              <Card key={i} className="p-4 flex flex-col items-center justify-center text-center">
                <stat.icon className={`${stat.color} mb-2`} size={20} />
                <p className="text-[10px] uppercase text-white/40 font-bold">{stat.label}</p>
                <p className="text-xl font-bold">{stat.val}</p>
              </Card>
            ))}
          </div>

          <Card className="p-8">
            <h3 className="font-bold text-lg mb-8">Weekly Cognitive Performance</h3>
            <MoodChart />
          </Card>
        </div>
      </main>
    </div>
  );
}