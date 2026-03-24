import { cn } from "@/lib/utils";

export const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("glass-card p-6 overflow-hidden", className)}>
    {children}
  </div>
);