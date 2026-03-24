"use client";
import { Sidebar } from "@/components/shared/Sidebar";
import { Navbar } from "@/components/shared/Navbar";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Music, Wind, Coffee, MapPin, AlertTriangle } from "lucide-react";

export default function InterventionsPage() {
  const actions = [
    { title: "Smart Ambient Lighting", desc: "Shift cabin hue to 450nm (Blue) to suppress melatonin during night driving.", icon: Wind },
    { title: "Spatial Audio Therapy", desc: "Activate 8D binaural beats for immediate cortisol reduction.", icon: Music },
    { title: "Neuro-Route Optimization", desc: "Reroute to a 'scenic' path with 40% less traffic density.", icon: MapPin },
    { title: "Quick Break Locator", desc: "Find nearest hydration and oxygen station.", icon: Coffee },
  ];

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 flex flex-col">
        <Navbar />
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Manual Interventions</h1>
            <p className="text-white/40">Override or trigger specific wellness protocols.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {actions.map((act, i) => (
              <Card key={i} className="flex gap-6 items-start group hover:border-accent/30 transition-colors">
                <div className="p-4 rounded-2xl bg-white/5 text-accent">
                  <act.icon size={32} />
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold text-lg">{act.title}</h3>
                  <p className="text-sm text-white/40 leading-relaxed">{act.desc}</p>
                  <Button variant="secondary" size="sm" className="mt-2">Activate Protocol</Button>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-12 p-8 rounded-3xl bg-red-500/5 border border-red-500/20 flex items-center justify-between">
            <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center text-red-500">
                    <AlertTriangle size={32} />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-red-500 uppercase">Panic Mode</h3>
                    <p className="text-white/40">Immediately contact emergency services and pull vehicle over safely.</p>
                </div>
            </div>
            <Button className="bg-red-500 hover:bg-red-600 text-white shadow-none">Emergency SOS</Button>
          </div>
        </div>
      </main>
    </div>
  );
}