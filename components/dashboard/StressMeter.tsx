"use client";
import { motion } from "framer-motion";

export const StressMeter = ({ value }: { value: number }) => {
  return (
    <div className="relative h-48 flex flex-col items-center justify-center">
      <svg className="w-40 h-40 transform -rotate-90">
        <circle
          cx="80"
          cy="80"
          r="70"
          stroke="currentColor"
          strokeWidth="12"
          fill="transparent"
          className="text-white/5"
        />
        <motion.circle
          cx="80"
          cy="80"
          r="70"
          stroke="currentColor"
          strokeWidth="12"
          fill="transparent"
          strokeDasharray={440}
          initial={{ strokeDashoffset: 440 }}
          animate={{ strokeDashoffset: 440 - (440 * value) / 100 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-accent"
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold tracking-tighter">{value}%</span>
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Stress Level</span>
      </div>
    </div>
  );
};