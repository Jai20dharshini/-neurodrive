"use client";
import { Sidebar } from "@/components/shared/Sidebar";
import { Navbar } from "@/components/shared/Navbar";
import { Card } from "@/components/ui/Card";
import { MOCK_SESSIONS } from "@/lib/mockData";
import { Calendar, Clock, BarChart3 } from "lucide-react";

export default function SessionsPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 flex flex-col">
        <Navbar />
        <div className="p-8">
          <h1 className="text-3xl font-bold mb-8">Drive History</h1>
          <div className="space-y-4">
            {MOCK_SESSIONS.map((session) => (
              <Card key={session.id} className="flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer">
                <div className="flex items-center gap-8">
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                      <Calendar size={14} />
                      {session.date}
                    </div>
                    <p className="font-bold text-lg">Commute {session.id}</p>
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                      <Clock size={14} />
                      Duration
                    </div>
                    <p className="font-medium">{session.duration}</p>
                  </div>
                </div>

                <div className="flex items-center gap-12">
                   <div className="text-right">
                     <p className="text-[10px] text-white/40 uppercase">Avg Stress</p>
                     <p className={`font-bold ${session.avgStress > 50 ? 'text-red-400' : 'text-accent'}`}>{session.avgStress}%</p>
                   </div>
                   <div className="bg-accent/10 text-accent px-4 py-1.5 rounded-full text-xs font-bold border border-accent/20">
                     {session.mood}
                   </div>
                   <BarChart3 className="text-white/20" size={20} />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}