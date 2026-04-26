"use client";

import React from "react";
import GlassCard from "@/components/GlassCard";
import MockMap from "@/components/MockMap";
import AnimatedBadge from "@/components/AnimatedBadge";
import { AlertTriangle, Activity, Map, Users, ArrowRight, CheckCircle2 } from "lucide-react";
import clsx from "clsx";
import { useImpact } from "@/context/ImpactContext";

export default function Dashboard() {
  const { requests, volunteers } = useImpact();

  // Map requests to map points
  const mapPoints = requests.map((req, i) => ({
    id: req.id,
    x: 20 + (i * 15) % 60, // Simulated dispersed coordinates
    y: 30 + (i * 20) % 50,
    urgency: req.urgency > 80 ? 'high' as const : req.urgency > 50 ? 'medium' as const : 'low' as const,
    problems: req.issue,
    requests: req.family_size,
    helpType: req.issue.split(' ')[0]
  }));

  // Calculate averages for stats
  const avgUrgency = requests.length ? Math.round(requests.reduce((acc, r) => acc + r.urgency, 0) / requests.length) : 0;
  const totalImpact = requests.reduce((acc, r) => acc + r.impact, 0);
  const avgNeglect = requests.length ? Math.round(requests.reduce((acc, r) => acc + r.neglect, 0) / requests.length) : 0;

  return (
    <div 
      className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8 h-[calc(100vh-64px)] flex flex-col relative"
      style={{ backgroundImage: "linear-gradient(to right, rgba(2, 6, 23, 0.9), rgba(2, 6, 23, 0.8)), url('/bg-dashboard.png')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
    >
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Activity className="text-cyan-400 w-6 h-6" />
            Global Command Center
          </h1>
          <p className="text-slate-400 text-sm mt-1">Real-time overview of current active crises and volunteer deployment.</p>
        </div>
        <div className="flex items-center gap-4">
          <AnimatedBadge color="red" text={`${requests.filter(r => r.urgency > 80).length} Critical Areas`} />
          <AnimatedBadge color="cyan" text={`${volunteers.length} Active Volunteers`} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 min-h-0">
        
        {/* Left Column - Stats & Feed */}
        <div className="flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar">
          <div className="grid grid-cols-2 gap-4">
            <GlassCard glow="red" className="p-4 flex flex-col relative group">
              <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Urgency Score</span>
              <span className="text-3xl font-bold text-white mb-2">{avgUrgency}<span className="text-red-500 text-sm ml-1">▲</span></span>
              <div className="bg-slate-950/80 border border-slate-700/50 p-2 rounded text-[10px] text-slate-300">
                <span className="text-red-400 font-semibold block mb-1">RATIONALE:</span>
                "{requests[0]?.whyUrgency || "Calculated priority based on life-threat levels."}"
              </div>
            </GlassCard>
            <GlassCard glow="cyan" className="p-4 flex flex-col relative group">
              <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Impact Score</span>
              <span className="text-3xl font-bold text-white mb-2">{totalImpact}</span>
              <div className="bg-slate-950/80 border border-slate-700/50 p-2 rounded text-[10px] text-slate-300">
                <span className="text-cyan-400 font-semibold block mb-1">RATIONALE:</span>
                "Directly affecting population density in reporting sectors."
              </div>
            </GlassCard>
            <GlassCard glow="yellow" className="p-4 flex flex-col col-span-2 relative group">
              <div className="flex justify-between items-center mb-1">
                <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Neglect Index</span>
                <span className="text-yellow-500 font-bold">{avgNeglect}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2.5 mt-1 sm:mt-2">
                <div className="bg-yellow-500 h-2.5 rounded-full" style={{ width: `${avgNeglect}%` }}></div>
              </div>
              <div className="mt-3 bg-slate-950/80 border border-slate-700/50 p-2 rounded text-[10px] text-slate-300">
                <span className="text-yellow-500 font-semibold block mb-1">RATIONALE:</span>
                "Measure of time since last aid deployment to active zones."
              </div>
            </GlassCard>
          </div>

          <GlassCard className="flex-1 flex flex-col min-h-[300px]">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-slate-400" />
              Live AI Data Feed
            </h3>
            <div className="flex flex-col gap-3 flex-1 overflow-y-auto pr-2">
              {requests.map((req, i) => (
                <div key={i} className={clsx("bg-slate-950/50 p-3 rounded-lg border", req.urgency > 80 ? "border-red-500/20" : req.urgency > 50 ? "border-yellow-500/20" : "border-blue-500/20")}>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-sm text-white font-medium">{req.location.split(',')[0]} → {req.issue}</span>
                    <AnimatedBadge color={req.urgency > 80 ? "red" : req.urgency > 50 ? "yellow" : "blue"} text={req.urgency > 80 ? "High" : req.urgency > 50 ? "Med" : "Low"} />
                  </div>
                  <p className="text-[10px] text-slate-500 font-mono">ID: {req.id} | Parsed: {`{"urgency":${req.urgency}}`}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Center Column - Map */}
        <div className="lg:col-span-2 flex flex-col min-h-[400px]">
          <GlassCard className="flex-1 p-2 border-slate-700/50 relative overflow-hidden">
            <div className="absolute top-4 right-4 z-10 flex gap-2">
              <span className="px-3 py-1 bg-slate-950/80 backdrop-blur border border-white/10 rounded-md text-xs text-slate-300 flex items-center gap-2">
                <Map className="w-3 h-3" /> Heatmap View
              </span>
            </div>
            <MockMap points={mapPoints} />
          </GlassCard>
        </div>

        {/* Right Column - Volunteers */}
        <div className="flex flex-col gap-6 overflow-y-auto">
          <GlassCard className="flex-1 flex flex-col min-h-[400px]">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <Users className="w-4 h-4 text-slate-400" />
                Active Field Units
              </h3>
              <button className="px-2 py-1 bg-cyan-600 hover:bg-cyan-500 text-white text-[10px] uppercase font-bold rounded flex items-center gap-1 transition-colors group">
                <Activity className="w-3 h-3 group-hover:animate-pulse" /> Swarm Alloc
              </button>
            </div>
            <div className="flex flex-col gap-3 flex-1 overflow-y-auto pr-2">
              {volunteers.map((vol, i) => (
                <div key={i} className="flex flex-col p-3 bg-slate-800/40 rounded-lg border border-transparent transition-colors hover:border-slate-700 relative overflow-hidden">
                  <div className="flex items-center justify-between mb-2 mt-1">
                    <div className="flex items-center gap-3">
                      <div className={clsx("w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white", vol.status === 'busy' ? "bg-cyan-700" : "bg-slate-700")}>
                        {vol.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-white">{vol.name}</div>
                        <div className="text-xs text-slate-400">{vol.role} • {vol.distance}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {vol.status === 'busy' ? <ArrowRight className="w-4 h-4 text-blue-400" /> : <div className="w-2 h-2 rounded-full bg-slate-500 mr-2" />}
                    </div>
                  </div>
                  <div className="bg-slate-950/80 rounded px-2 py-1 text-[10px] text-slate-400 border border-white/5 flex items-start gap-1">
                    <span className="text-cyan-500 font-semibold">INFO:</span> {vol.status === 'busy' ? "Currently en route to assigned zone." : "Awaiting assignment via Swarm AI."}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="flex flex-col p-4 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-1 bg-purple-500 h-full" />
             <h3 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                <Activity className="w-4 h-4 text-purple-400" />
                AI Predictive Insights
             </h3>
             <div className="text-xs text-slate-300 mb-3">
               High chance of <span className="font-bold text-white">Food Shortage</span> in Sector 4 next week.
             </div>
             <div className="flex flex-col gap-2">
                <div className="flex justify-between text-[10px] text-slate-400">
                   <span>Prediction Confidence</span>
                   <span className="text-purple-400 font-bold">89%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 border border-white/5">
                   <div className="bg-gradient-to-r from-purple-600 to-cyan-400 h-1.5 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]" style={{ width: '89%' }}></div>
                </div>
             </div>
          </GlassCard>
        </div>

      </div>
    </div>
  );
}
