"use client";
import { Sidebar } from "@/components/shared/Sidebar";
import { Navbar } from "@/components/shared/Navbar";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function SettingsPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 flex flex-col">
        <Navbar />
        <div className="p-8 max-w-4xl">
          <h1 className="text-3xl font-bold mb-8">System Settings</h1>
          
          <div className="space-y-6">
            <Card className="space-y-6">
              <h3 className="font-bold text-xl">Neuro-Link Configuration</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 uppercase">Sensitivity Threshold</label>
                  <Input defaultValue="Medium-High" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 uppercase">AI Voice Signature</label>
                  <Input defaultValue="Neural-Echo (Female)" />
                </div>
              </div>
            </Card>

            <Card className="space-y-6">
              <h3 className="font-bold text-xl">Privacy & Data</h3>
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl">
                <div>
                  <p className="font-bold">Cloud Synching</p>
                  <p className="text-xs text-white/40">Store neural logs on NeuroDrive Secure Cloud.</p>
                </div>
                <div className="w-12 h-6 bg-accent rounded-full relative">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-black rounded-full" />
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl">
                <div>
                  <p className="font-bold">Biometric Sharing</p>
                  <p className="text-xs text-white/40">Share anonymized stress data with Traffic Intelligence.</p>
                </div>
                <div className="w-12 h-6 bg-white/10 rounded-full relative">
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white/40 rounded-full" />
                </div>
              </div>
            </Card>

            <div className="flex justify-end gap-4">
              <Button variant="ghost">Reset Defaults</Button>
              <Button>Save Configuration</Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}