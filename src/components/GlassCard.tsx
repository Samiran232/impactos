import React from "react";
import clsx from "clsx";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glow?: "cyan" | "blue" | "red" | "yellow" | "none";
}

export default function GlassCard({ children, className, glow = "none", ...props }: GlassCardProps) {
  const glowClasses = {
    cyan: "shadow-[0_0_15px_rgba(34,211,238,0.15)] border-cyan-500/30",
    blue: "shadow-[0_0_15px_rgba(59,130,246,0.15)] border-blue-500/30",
    red: "shadow-[0_0_15px_rgba(239,68,68,0.15)] border-red-500/30",
    yellow: "shadow-[0_0_15px_rgba(234,179,8,0.15)] border-yellow-500/30",
    none: "border-white/10"
  };

  return (
    <div 
      className={clsx(
        "glass-card rounded-2xl p-6",
        glowClasses[glow],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
