"use client";
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Zap } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
        router.push('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-hero-mesh">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card w-full max-w-md p-10 border border-white/10"
      >
        <div className="text-center mb-10">
            <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center text-black mx-auto mb-4">
                <Zap size={24} fill="currentColor" />
            </div>
            <h1 className="text-2xl font-bold">Welcome Back</h1>
            <p className="text-white/40 text-sm mt-2">Initialize your driver profile</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-white/40 uppercase tracking-widest ml-1">Email System ID</label>
            <Input type="email" placeholder="driver@neurodrive.ai" required />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-white/40 uppercase tracking-widest ml-1">Access Protocol</label>
            <Input type="password" placeholder="••••••••" required />
          </div>
          <Button className="w-full h-14" disabled={loading}>
            {loading ? "Authenticating..." : "Establish Connection"}
          </Button>
        </form>

        <p className="text-center text-white/40 text-sm mt-8">
          New operative? <Link href="/auth/signup" className="text-accent hover:underline">Register Biometrics</Link>
        </p>
      </motion.div>
    </div>
  );
}