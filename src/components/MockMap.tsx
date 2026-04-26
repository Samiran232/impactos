import React, { useState } from 'react';
import clsx from 'clsx';
import { MapPin, AlertCircle, Users, Package } from 'lucide-react';

interface Point {
  id: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  urgency: 'high' | 'medium' | 'low';
  problems?: string;
  requests?: number;
  helpType?: string;
}

interface MockMapProps {
  points?: Point[];
  className?: string;
  showHeatmap?: boolean;
}

export default function MockMap({ points = [], className, showHeatmap = true }: MockMapProps) {
  const [activePoint, setActivePoint] = useState<Point | null>(null);
  return (
    <div className={clsx("relative w-full h-full bg-slate-900 rounded-lg overflow-hidden border border-white/10", className)}>
      {/* Grid background simulation */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)',
          backgroundSize: '2rem 2rem'
        }}
      />
      
      {/* Ambient glow map simulation */}
      <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-transparent to-slate-900 opacity-80" />

      {/* Heatmap blur simulation */}
      {showHeatmap && points.map((p) => (
        <div
          key={`heat-${p.id}`}
          className={clsx(
            "absolute w-32 h-32 -ml-16 -mt-16 rounded-full blur-[40px] opacity-40",
            p.urgency === 'high' ? "bg-red-600" : p.urgency === 'medium' ? "bg-yellow-600" : "bg-blue-600"
          )}
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
        />
      ))}

      {/* Radar sweeping line simulation */}
      <div className="absolute inset-0 border-2 border-cyan-500/10 rounded-full w-[200%] h-[200%] -top-[50%] -left-[50%] animate-[spin_10s_linear_infinite] origin-center opacity-30 select-none pointer-events-none" 
        style={{ background: 'conic-gradient(from 0deg, transparent 70%, rgba(34, 211, 238, 0.1) 100%)' }}
      />

      {/* Points */}
      {points.map((p) => (
        <div
          key={`point-${p.id}`}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer z-10"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
          onClick={(e) => { e.stopPropagation(); setActivePoint(activePoint?.id === p.id ? null : p); }}
        >
          <div className="relative">
            <span className={clsx(
              "absolute -inset-2 rounded-full opacity-50 animate-ping",
              p.urgency === 'high' ? "bg-red-500" : p.urgency === 'medium' ? "bg-yellow-500" : "bg-blue-500"
            )}></span>
            <div className={clsx(
              "relative p-1.5 rounded-full backdrop-blur-md border shadow-lg transition-transform",
              activePoint?.id === p.id && "scale-125 ring-2 ring-white ring-offset-2 ring-offset-slate-900",
              p.urgency === 'high' ? "bg-red-500/80 border-red-400" : p.urgency === 'medium' ? "bg-yellow-500/80 border-yellow-400" : "bg-blue-500/80 border-blue-400"
            )}>
              <MapPin className="w-4 h-4 text-white" />
            </div>
          </div>
          
          {/* Tooltip Card */}
          {activePoint?.id === p.id && (
            <div className="absolute top-10 left-1/2 -translate-x-1/2 w-48 bg-slate-900/95 backdrop-blur border border-white/20 rounded-lg p-3 shadow-2xl z-50 flex flex-col gap-2 cursor-default" onClick={e => e.stopPropagation()}>
               <div className="flex items-start justify-between border-b border-white/10 pb-2 mb-1">
                 <span className="text-white text-xs font-bold uppercase tracking-wider">Sector Overview</span>
                 <span className={clsx("w-2 h-2 rounded-full mt-1", p.urgency === 'high' ? "bg-red-500" : p.urgency === 'medium' ? "bg-yellow-500" : "bg-blue-500")} />
               </div>
               
               <div className="flex gap-2 items-start text-xs text-slate-300 bg-slate-800/50 p-1.5 rounded border border-white/5">
                 <AlertCircle className="w-3 h-3 text-red-400 shrink-0 mt-0.5" />
                 <span>{p.problems || "Multiple reports logged"}</span>
               </div>
               <div className="flex gap-2 items-start text-xs text-slate-300 bg-slate-800/50 p-1.5 rounded border border-white/5">
                 <Users className="w-3 h-3 text-cyan-400 shrink-0 mt-0.5" />
                 <span>{p.requests || 0} active urgent requests</span>
               </div>
               <div className="flex gap-2 items-start text-xs text-slate-300 bg-slate-800/50 p-1.5 rounded border border-white/5">
                 <Package className="w-3 h-3 text-green-400 shrink-0 mt-0.5" />
                 <span>Need: {p.helpType || "General"}</span>
               </div>
            </div>
          )}
        </div>
      ))}

      {/* Click outside to close */}
      <div className="absolute inset-0 z-0" onClick={() => setActivePoint(null)} />
      
      {/* Legend */}
      <div className="absolute bottom-4 left-4 glass-card p-3 rounded-lg flex flex-col gap-2 scale-90 origin-bottom-left border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <span className="text-xs text-slate-300">High Urgency</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="text-xs text-slate-300">Medium</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500" />
          <span className="text-xs text-slate-300">Low Urgency</span>
        </div>
      </div>
    </div>
  );
}
