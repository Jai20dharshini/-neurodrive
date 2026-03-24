"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Activity, MessageSquare, History, Settings, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', href: '/dashboard' },
  { icon: Activity, label: 'Analytics', href: '/dashboard/analytics' },
  { icon: MessageSquare, label: 'Assistant', href: '/dashboard/assistant' },
  { icon: Zap, label: 'Interventions', href: '/dashboard/interventions' },
  { icon: History, label: 'Sessions', href: '/dashboard/sessions' },
  { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
];

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-white/10 flex flex-col p-6 h-screen sticky top-0">
      <div className="flex items-center gap-3 mb-12">
        <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <Zap className="text-black w-5 h-5 fill-current" />
        </div>
        <span className="text-xl font-bold tracking-tighter">NEURODRIVE</span>
      </div>
      
      <nav className="space-y-2 flex-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                isActive ? "bg-accent/10 text-accent" : "text-white/50 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon size={20} className={cn(isActive ? "text-accent" : "text-white/50 group-hover:text-white")} />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-6 border-t border-white/10">
        <div className="bg-gradient-to-br from-secondary/20 to-accent/10 p-4 rounded-2xl border border-white/5">
            <p className="text-xs text-white/60 mb-1">Safety Score</p>
            <p className="text-2xl font-bold">98%</p>
        </div>
      </div>
    </aside>
  );
};