"use client";
import { Bell, User } from 'lucide-react';

export const Navbar = () => {
  return (
    <header className="h-20 border-b border-white/10 flex items-center justify-between px-8 bg-black/50 backdrop-blur-md sticky top-0 z-50">
      <div>
        <h2 className="text-white/40 text-sm font-medium">System Status: <span className="text-accent">Optimized</span></h2>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-white/5 rounded-full transition-colors relative text-white/70">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-black"></span>
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-white/10">
          <div className="text-right">
            <p className="text-sm font-bold">Alex Driver</p>
            <p className="text-[10px] text-white/40">Premium Member</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-accent to-secondary flex items-center justify-center border-2 border-white/10">
             <User size={20} />
          </div>
        </div>
      </div>
    </header>
  );
};