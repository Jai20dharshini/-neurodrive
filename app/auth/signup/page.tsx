"use client";
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { ShieldCheck } from 'lucide-react';

export default function SignupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => router.push('/dashboard'), 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-hero-mesh p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card w-full max-w-md p-10 border border-white/10"
      >
        <div className="text-center mb-8">
            <ShieldCheck className="mx-auto mb-4 text-accent" size={48} />
            <h1 className="text-2xl font-bold italic tracking-tighter">NEURO-LINK SETUP</h1>
            <p className="text-white/40 text-sm mt-2">Initialize your biometric driving profile</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input placeholder="Full Name" required />
          <Input type="email" placeholder="Email Address" required />
          <Input type="password" placeholder="Create Security Protocol (Password)" required />
          <div className="flex items-center gap-2 p-4 bg-white/5 rounded-xl border border-white/5">
            <input type="checkbox" className="accent-accent" id="terms" required />
            <label htmlFor="terms" className="text-[10px] text-white/50 leading-tight">
              I consent to real-time neural monitoring and biometric data processing for safety optimization.
            </label>
          </div>
          <Button className="w-full h-14" disabled={loading}>
            {loading ? "Registering..." : "Initialize Profile"}
          </Button>
        </form>

        <p className="text-center text-white/40 text-sm mt-8">
          Already linked? <Link href="/auth/login" className="text-accent hover:underline">Establish Link</Link>
        </p>
      </motion.div>
    </div>
  );
}