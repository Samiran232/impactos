"use client";

import React, { useState } from "react";
import GlassCard from "@/components/GlassCard";
import AnimatedBadge from "@/components/AnimatedBadge";
import { Navigation2, MapPin, Clock, Filter, CheckCircle2 } from "lucide-react";
import clsx from "clsx";
import { useImpact } from "@/context/ImpactContext";

export default function VolunteerApp() {
  const { requests, resolveTask, updateRequestStatus } = useImpact();
  const [microTasksOnly, setMicroTasksOnly] = useState(false);
  const [offlineMode, setOfflineMode] = useState(false);
  const [syncQueue, setSyncQueue] = useState(0);
  const [acceptedTaskId, setAcceptedTaskId] = useState<string | null>(null);
  const [completingTask, setCompletingTask] = useState(false);
  const [taskNotes, setTaskNotes] = useState("");
  const [photoUploaded, setPhotoUploaded] = useState(false);

  // Map requests to tasks for the volunteer
  const availableTasks = requests
    .filter(req => req.status !== 'resolved')
    .map(req => ({
      id: req.id,
      title: req.issue,
      location: req.location,
      distance: "Ongoing",
      time: req.urgency > 80 ? "Immediate" : "20-40 mins",
      urgency: req.urgency > 80 ? 'high' as const : req.urgency > 50 ? 'medium' as const : 'low' as const,
      type: req.urgency < 60 ? 'micro' : 'standard',
      matchLogic: req.urgency > 80 
        ? "Swarm AI prioritized this due to high life-threat score." 
        : "Assigned based on your nearby location and resource match.",
      status: req.status
    }));

  const visibleTasks = availableTasks.filter(t => !microTasksOnly || t.type === 'micro');
  const acceptedTask = availableTasks.find(t => t.id === acceptedTaskId);

  const handleAccept = (id: string) => {
    setAcceptedTaskId(id);
    updateRequestStatus(id, 'in-progress', 'v1'); // v1 is the simulated current volunteer
  };

  const handleResolve = () => {
    if (offlineMode) {
      setSyncQueue(prev => prev + 1);
    }
    if (acceptedTaskId) {
      resolveTask(acceptedTaskId, taskNotes, photoUploaded);
    }
    setAcceptedTaskId(null);
    setCompletingTask(false);
    setPhotoUploaded(false);
    setTaskNotes("");
  };

  return (
    <div
      className="w-full max-w-[600px] mx-auto px-4 py-8 h-[calc(100vh-64px)] flex flex-col relative"
      style={{ backgroundImage: "linear-gradient(to right, rgba(2, 6, 23, 0.95), rgba(2, 6, 23, 0.95)), url('/bg-volunteer.png')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
    >
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Nearby Tasks</h1>
          <p className="text-slate-400 text-sm mt-1">Found {visibleTasks.length} tasks around you</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setOfflineMode(!offlineMode)}
            className={clsx(
              "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all",
              offlineMode ? "bg-red-500/20 text-red-400 border border-red-500/50" : "bg-slate-800 text-slate-400 border border-slate-700 hover:text-white"
            )}
          >
            <div className={clsx("w-2 h-2 rounded-full", offlineMode ? "bg-red-500" : "bg-green-500")} />
            <span className="hidden sm:inline">{offlineMode ? "Offline" : "Online"}</span>
          </button>
          
          <button
            onClick={() => setMicroTasksOnly(!microTasksOnly)}
            className={clsx(
              "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all",
              microTasksOnly ? "bg-cyan-500 text-slate-900 shadow-[0_0_10px_rgba(34,211,238,0.5)]" : "glass-button text-slate-300"
            )}
          >
            <Filter className="w-4 h-4" />
            <span className="hidden sm:inline">Micro-tasks</span>
          </button>
        </div>
      </div>

      {offlineMode && (
        <div className="mb-4 p-3 bg-slate-900 border border-red-500/30 rounded-lg flex items-center justify-between shadow-[0_0_15px_rgba(239,68,68,0.1)]">
          <div className="flex flex-col">
            <span className="text-white text-sm font-medium">Local Data Storage Active</span>
            <span className="text-slate-400 text-xs">{syncQueue} pending updates</span>
          </div>
        </div>
      )}
      {!offlineMode && syncQueue > 0 && (
         <div className="mb-4 p-3 bg-slate-900 border border-green-500/30 rounded-lg flex items-center justify-between">
          <div className="flex flex-col">
             <span className="text-white text-sm font-medium">Reconnected</span>
             <span className="text-slate-400 text-xs">{syncQueue} pending updates</span>
          </div>
          <button onClick={() => setSyncQueue(0)} className="px-3 py-1.5 bg-green-600 hover:bg-green-500 text-white rounded text-xs font-semibold transiton-colors">
            Sync Now
          </button>
        </div>
      )}

      {acceptedTask && (
        <div className="mb-6 p-4 bg-slate-900 border border-green-500/30 rounded-xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col gap-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-green-400 text-xs font-bold uppercase tracking-wider mb-1 block">Active Route</span>
                <h3 className="text-white font-semibold text-lg">{acceptedTask.title}</h3>
              </div>
              <AnimatedBadge color="green" text="In Progress" />
            </div>

            <div className="h-32 bg-slate-950 rounded-lg relative overflow-hidden border border-white/5 flex items-center justify-center">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)', backgroundSize: '1rem 1rem' }} />
              <div className="w-3/4 h-0.5 bg-slate-700 relative rotate-12">
                <div className="absolute top-1/2 left-0 w-3 h-3 bg-blue-500 rounded-full transform -translate-y-1/2 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                <div className="absolute top-1/2 right-0 w-4 h-4 bg-green-500 rounded-full transform -translate-y-1/2 flex items-center justify-center"><Navigation2 className="w-3 h-3 text-white" /></div>
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-green-500 transform -translate-y-1/2 w-[60%]" />
              </div>
            </div>

            {!completingTask ? (
              <button
                onClick={() => setCompletingTask(true)}
                className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-md text-sm font-medium transition-colors"
              >
                Complete Task
              </button>
            ) : (
              <div className="mt-4 pt-4 border-t border-white/10 space-y-4">
                <h4 className="text-white text-sm font-semibold">Impact Verification</h4>
                
                <div 
                  onClick={() => setPhotoUploaded(true)}
                  className="w-full h-24 border-2 border-dashed border-white/20 rounded-md bg-slate-900/50 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-800 transition-colors"
                >
                  {photoUploaded ? (
                    <span className="text-green-400 text-sm flex items-center gap-2"><CheckCircle2 className="w-4 h-4"/> Photo Attached</span>
                  ) : (
                    <span className="text-slate-400 text-sm">Tap to upload photo (required)</span>
                  )}
                </div>

                <textarea 
                  value={taskNotes}
                  onChange={(e) => setTaskNotes(e.target.value)}
                  className="w-full bg-slate-900/50 border border-white/10 rounded-md px-3 py-2 text-white text-sm focus:outline-none focus:border-green-500 h-20 resize-none" 
                  placeholder="Add completion notes..."
                />

                <button
                  onClick={handleResolve}
                  className={clsx("w-full py-2 text-white rounded-md text-sm font-medium transition-colors flex justify-center items-center gap-2", photoUploaded && taskNotes ? "bg-green-600 hover:bg-green-500" : "bg-slate-700 cursor-not-allowed opacity-50")}
                  disabled={!photoUploaded || !taskNotes}
                >
                  <CheckCircle2 className="w-4 h-4" /> Submit Report & Resolve
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar flex flex-col gap-4 pb-20">
        {visibleTasks.map(task => (
          <GlassCard key={task.id} className={clsx("p-4 flex flex-col gap-4 transition-opacity", acceptedTaskId && acceptedTaskId !== task.id && "opacity-50 pointer-events-none")}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-white font-semibold text-lg">{task.title}</h3>
                <div className="text-slate-400 text-sm mt-1 flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {task.location}
                </div>
              </div>
              <AnimatedBadge color={task.urgency === 'high' ? 'red' : task.urgency === 'medium' ? 'yellow' : 'blue'} text={task.urgency.charAt(0).toUpperCase() + task.urgency.slice(1)} animate={task.urgency === 'high'} />
            </div>

            <div className="flex items-center gap-4 text-sm bg-slate-950/50 p-2 rounded-md">
              <div className="flex items-center gap-1 text-slate-300">
                <Navigation2 className="w-4 h-4 text-cyan-400" />
                {task.distance}
              </div>
              <div className="w-px h-4 bg-white/10" />
              <div className="flex items-center gap-1 text-slate-300">
                <Clock className="w-4 h-4 text-yellow-400" />
                {task.time}
              </div>
            </div>

            <div className="bg-slate-950/80 rounded p-2 text-xs text-slate-400 border border-white/5 flex flex-col gap-1">
              <span className="text-cyan-500 font-semibold text-[10px] uppercase">RATIONALE:</span>
              <span>{task.matchLogic}</span>
            </div>

            {!acceptedTaskId && (
              <button
                onClick={() => handleAccept(task.id)}
                className="w-full mt-2 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-md transition-colors shadow-[0_0_15px_rgba(34,211,238,0.3)]"
              >
                Accept Task
              </button>
            )}
            {acceptedTaskId === task.id && (
              <button disabled className="w-full mt-2 py-3 bg-slate-800 text-slate-400 font-bold rounded-md flex justify-center items-center gap-2">
                <CheckCircle2 className="w-5 h-5" /> Task Accepted
              </button>
            )}
          </GlassCard>
        ))}
      </div>

    </div>
  );
}
