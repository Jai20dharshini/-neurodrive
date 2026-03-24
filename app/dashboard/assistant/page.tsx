"use client";
import { Sidebar } from "@/components/shared/Sidebar";
import { Navbar } from "@/components/shared/Navbar";
import { ChatUI } from "@/components/assistant/ChatUI";

export default function AssistantPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <Navbar />
        <div className="flex-1 p-8 flex flex-col">
            <ChatUI />
        </div>
      </main>
    </div>
  );
}