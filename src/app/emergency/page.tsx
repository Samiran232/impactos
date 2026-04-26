"use client";

import React, { useState, useEffect } from "react";
import GlassCard from "@/components/GlassCard";
import { AlertCircle, Phone, Radio, Settings2, Send, Users, CheckCircle2, ArrowDown, Database, Cpu, Image as ImageIcon, Mic, Brain, TrendingUp } from "lucide-react";
import clsx from "clsx";
import { useImpact } from "@/context/ImpactContext";

export default function EmergencyPage() {
  const { addRequest, volunteers, updateRequestStatus } = useImpact();
  const [sosSent, setSosSent] = useState(false);

  const [inputType, setInputType] = useState<'text' | 'voice' | 'image'>('text');
  const [rawInput, setRawInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [structuredData, setStructuredData] = useState<any>(null);
  const [matched, setMatched] = useState(false);
  const [matchedVol, setMatchedVol] = useState<any>(null);

  const handleSos = () => {
    setSosSent(true);
    // Auto-create a high urgency request
    addRequest({
      location: "Current GPS Coordinates",
      family_size: 1,
      issue: "SOS Broadcast - Immediate Rescue Needed",
      urgency: 98,
      impact: 10,
      neglect: 20,
      whyUrgency: "Emergency SOS triggered by user - immediate life threat."
    });
    setTimeout(() => setSosSent(false), 5000);
  };

  const startVoiceCapture = () => {
    setIsRecording(true);
    setRawInput("");
    setTimeout(() => {
      setRawInput("famly size 5 no fud 2 dys. child sick.");
      setIsRecording(false);
    }, 3000);
  };

  const startOCRScan = () => {
    setIsScanning(true);
    setRawInput("");
    setTimeout(() => {
      setRawInput("Need medical help. 3 people. Sector 4.");
      setIsScanning(false);
    }, 3000);
  };

  const simulateProcessing = () => {
    setIsProcessing(true);
    setStructuredData(null);
    setMatched(false);
    setTimeout(() => {
      const input = rawInput.toLowerCase();
      
      let category = "General Need";
      if (input.includes('food') || input.includes('fud')) category = "Food Shortage";
      else if (input.includes('medic') || input.includes('health') || input.includes('blood') || input.includes('sick')) category = "Medical Emergency";
      else if (input.includes('shelter') || input.includes('tent') || input.includes('house')) category = "Shelter Needed";

      const familySizeMatch = input.match(/\d+/);
      const fs = input.includes('5') ? 5 : (familySizeMatch ? parseInt(familySizeMatch[0]) : 1);

      const processed = {
        extracted_data: {
          family_size: fs,
          issue_category: category,
          duration: input.includes('2') || input.includes('dys') ? "2 days" : "unknown"
        },
        ai_scores: {
          urgency: { score: 92, label: "High", reason: "Critical life-sustaining resource missing for multiple days." },
          impact: { score: 85, label: "High", reason: `Affects ${fs} individuals directly.` },
          neglect: { score: 78, label: "Medium", reason: "No aid dispatched to this block in past 48h." }
        }
      };

      setStructuredData(processed);
      setIsProcessing(false);

      // ADD TO GLOBAL CONTEXT
      addRequest({
        location: input.includes('sector 4') ? "Sector 4, Block C" : "Known Hotspot A",
        family_size: fs,
        issue: category,
        urgency: processed.ai_scores.urgency.score,
        impact: processed.ai_scores.impact.score,
        neglect: processed.ai_scores.neglect.score,
        rawInput: rawInput,
        whyUrgency: processed.ai_scores.urgency.reason
      });

    }, 2000);
  };

  const findMatch = () => {
    const vol = volunteers.find(v => v.status === 'available') || volunteers[0];
    setMatchedVol(vol);
    setMatched(true);
  };

  return (
    <div
      className="w-full relative min-h-[calc(100vh-64px)]"
      style={{ backgroundImage: "linear-gradient(to right, rgba(2, 6, 23, 0.95), rgba(2, 6, 23, 0.85)), url('/bg-emergency.png')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
    >
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-12 relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 flex items-center justify-center gap-3">
            <AlertCircle className="text-red-500 w-10 h-10" />
            Emergency Help
          </h1>
          <p className="text-slate-400 text-lg">Broadcast your need or contact verified local volunteers immediately.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Left Column - SOS & Request Form */}
          <div className="flex flex-col gap-8">
            <GlassCard glow="red" className="p-8 text-center flex flex-col items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-red-900/10 pointer-events-none" />
              <h2 className="text-xl font-bold text-white mb-2 relative z-10">Instant SOS Broadcast</h2>
              <p className="text-slate-400 text-sm mb-6 relative z-10">Alerts all active volunteers within a 5km radius immediately.</p>

              <button
                onClick={handleSos}
                className={clsx(
                  "relative w-48 h-48 rounded-full flex flex-col items-center justify-center transition-all duration-300 z-10",
                  sosSent
                    ? "bg-slate-800 border-2 border-slate-600 text-slate-400 scale-95"
                    : "bg-red-600 hover:bg-red-500 hover:scale-105 active:scale-95 shadow-[0_0_50px_rgba(239,68,68,0.5)] border-4 border-red-400/50 cursor-pointer"
                )}
              >
                {sosSent ? (
                  <>
                    <span className="font-bold text-xl uppercase tracking-widest mb-2">Sent</span>
                    <span className="text-xs">Help is on the way</span>
                  </>
                ) : (
                  <>
                    <Radio className="w-12 h-12 text-white mb-2 animate-pulse" />
                    <span className="font-bold text-2xl uppercase text-white tracking-widest text-shadow">SOS</span>
                  </>
                )}
              </button>
            </GlassCard>

            <GlassCard className="p-6">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Settings2 className="text-cyan-400 w-5 h-5" /> Smart Request Input
              </h2>
              
              <div className="flex gap-2 mb-4 bg-slate-900/50 p-1 rounded-md">
                <button onClick={() => setInputType('text')} className={clsx("flex-1 py-2 text-sm font-medium rounded", inputType === 'text' ? "bg-cyan-600 text-white" : "text-slate-400 hover:text-white")}>Text</button>
                <button onClick={() => setInputType('voice')} className={clsx("flex-1 py-2 text-sm font-medium rounded", inputType === 'voice' ? "bg-cyan-600 text-white" : "text-slate-400 hover:text-white")}>Voice Capture</button>
                <button onClick={() => setInputType('image')} className={clsx("flex-1 py-2 text-sm font-medium rounded", inputType === 'image' ? "bg-cyan-600 text-white" : "text-slate-400 hover:text-white")}>Image OCR</button>
              </div>

              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); simulateProcessing(); }}>
                {inputType === 'text' && (
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Describe the situation</label>
                    <textarea 
                      value={rawInput}
                      onChange={(e) => setRawInput(e.target.value)}
                      className="w-full bg-slate-900/50 border border-white/10 rounded-md px-4 py-2 text-white focus:outline-none focus:border-cyan-500 h-24 resize-none" 
                      placeholder="e.g. famly size 5 no fud 2 dys"
                    ></textarea>
                  </div>
                )}
                
                {inputType === 'voice' && (
                  <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-white/10 rounded-md bg-slate-900/30 text-center relative overflow-hidden">
                    {isRecording && (
                      <div className="absolute inset-0 flex items-center justify-center gap-1 opacity-20 pointer-events-none">
                        {[...Array(12)].map((_, i) => (
                          <div key={i} className="w-1 bg-cyan-400 animate-wave rounded-full" style={{ height: `${Math.random() * 40 + 20}px`, animationDelay: `${i * 0.1}s` }} />
                        ))}
                      </div>
                    )}
                    <div 
                      onClick={startVoiceCapture}
                      className={clsx("w-16 h-16 rounded-full flex items-center justify-center mb-4 cursor-pointer hover:bg-cyan-900/50 transition-all border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.2)]", isRecording ? "bg-cyan-900 scale-110" : "bg-slate-800")}
                    >
                      <Mic className={clsx("w-6 h-6", isRecording ? "text-white animate-pulse" : "text-cyan-400")} />
                    </div>
                    <p className="text-sm text-slate-400 mb-2">{isRecording ? "Listening..." : "Tap to start recording"}</p>
                    <p className="text-xs text-slate-500">Auto-transcription simulation</p>
                    <textarea value={rawInput} onChange={(e) => setRawInput(e.target.value)} className="mt-4 w-full bg-slate-900/50 border border-white/10 rounded-md px-4 py-2 text-sm text-white resize-none h-20 focus:outline-none focus:border-cyan-500 transition-all font-mono" placeholder='Mock transcribed text will appear here...' />
                  </div>
                )}

                {inputType === 'image' && (
                  <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-white/10 rounded-md bg-slate-900/30 text-center relative overflow-hidden">
                    {isScanning && (
                      <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500/50 shadow-[0_0_15px_rgba(34,211,238,0.8)] animate-scan z-20" />
                    )}
                    <div 
                      onClick={startOCRScan}
                      className={clsx("w-16 h-16 rounded-full flex items-center justify-center mb-4 cursor-pointer hover:bg-cyan-900/50 transition-all border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.2)]", isScanning ? "bg-cyan-900 scale-110" : "bg-slate-800")}
                    >
                      <ImageIcon className={clsx("w-6 h-6", isScanning ? "text-white" : "text-cyan-400")} />
                    </div>
                    <p className="text-sm text-slate-400 mb-2">{isScanning ? "Scanning Document..." : "Upload handwritten note"}</p>
                    <p className="text-xs text-slate-500">OCR extraction simulation</p>
                    <textarea value={rawInput} onChange={(e) => setRawInput(e.target.value)} className="mt-4 w-full bg-slate-900/50 border border-white/10 rounded-md px-4 py-2 text-sm text-white resize-none h-20 focus:outline-none focus:border-cyan-500 transition-all font-mono" placeholder='Mock OCR extracted text will appear here...' />
                  </div>
                )}

                <button type="submit" disabled={isProcessing || !rawInput} className={clsx("w-full py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-md transition-colors flex items-center justify-center gap-2", (isProcessing || !rawInput) && "opacity-70 cursor-not-allowed")}>
                  <Settings2 className={clsx("w-5 h-5", isProcessing && "animate-spin")} /> 
                  {isProcessing ? "Processing via NLP Pipeline..." : "Process Request"}
                </button>
              </form>

              {/* Data Transformation Visualization */}
              {isProcessing && !structuredData && (
                 <div className="mt-6 p-6 bg-slate-950/80 rounded-lg border border-cyan-500/30 flex flex-col items-center justify-center space-y-4">
                    <div className="relative">
                      <Cpu className="w-10 h-10 text-cyan-400" />
                      <div className="absolute inset-0 bg-cyan-400 blur-lg opacity-50 animate-pulse"></div>
                    </div>
                    <p className="text-sm text-cyan-300 animate-pulse">Running Entity Extraction model...</p>
                 </div>
              )}

              {structuredData && !isProcessing && (
                <div className="mt-6 p-6 bg-slate-950/80 rounded-lg border border-green-500/30">
                  <div className="flex items-center gap-2 mb-6">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    <span className="text-lg font-bold text-green-400">Data Processed Successfully</span>
                  </div>
                  
                  {/* Pipeline container */}
                  <div className="flex flex-col space-y-4 relative">
                    
                    {/* Step 1: Raw Input */}
                    <div className="relative z-10 flex items-start gap-4 p-4 bg-slate-900 rounded-lg border border-white/10">
                      <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center shrink-0">
                         {inputType === 'text' ? <Settings2 className="w-5 h-5 text-slate-400" /> : inputType === 'voice' ? <Mic className="w-5 h-5 text-slate-400" /> : <ImageIcon className="w-5 h-5 text-slate-400" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">1. Raw Unstructured Input</span>
                        <p className="text-slate-300 italic truncate break-words whitespace-normal text-sm hover:text-white transition-colors">"{rawInput}"</p>
                      </div>
                    </div>

                    {/* Arrow Down */}
                    <div className="flex justify-center -my-2 relative z-0">
                      <ArrowDown className="w-6 h-6 text-cyan-500/50" />
                    </div>

                    {/* Step 2: NLP Model */}
                    <div className="relative z-10 flex items-start gap-4 p-4 bg-cyan-900/20 rounded-lg border border-cyan-500/30">
                      <div className="w-10 h-10 rounded-full bg-cyan-900 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(34,211,238,0.3)]">
                        <Cpu className="w-5 h-5 text-cyan-400" />
                      </div>
                      <div className="flex-1">
                        <span className="text-xs font-semibold text-cyan-500 uppercase tracking-wider block mb-1">2. AI Entity Extraction</span>
                        <div className="flex flex-wrap gap-2 mt-2">
                           <span className="text-xs bg-cyan-950 px-2 py-1 rounded text-cyan-300 border border-cyan-800">Identify Count: {structuredData.extracted_data.family_size}</span>
                           <span className="text-xs bg-cyan-950 px-2 py-1 rounded text-cyan-300 border border-cyan-800">Classify: {structuredData.extracted_data.issue_category}</span>
                           <span className="text-xs bg-cyan-950 px-2 py-1 rounded text-emerald-300 border border-emerald-800">Severity: High</span>
                        </div>
                      </div>
                    </div>

                    {/* Arrow Down */}
                    <div className="flex justify-center -my-2 relative z-0">
                      <ArrowDown className="w-6 h-6 text-green-500/50" />
                    </div>

                    {/* Step 3: Structured Output */}
                    <div className="relative z-10 flex items-start gap-4 p-4 bg-cyan-950/20 rounded-lg border border-green-500/30">
                      <div className="w-10 h-10 rounded-full bg-green-900/30 flex items-center justify-center shrink-0 border border-green-500/50">
                        <Database className="w-5 h-5 text-green-400" />
                      </div>
                      <div className="flex-1 w-full min-w-0">
                        <span className="text-xs font-semibold text-green-500 uppercase tracking-wider block mb-2">3. Clean Structured JSON</span>
                        <div className="bg-black/60 p-3 rounded border border-white/5 font-mono text-sm text-green-300 overflow-x-auto shadow-inner">
                          <pre>{JSON.stringify(structuredData.extracted_data, null, 2)}</pre>
                        </div>
                      </div>
                    </div>

                    {/* Arrow Down */}
                    <div className="flex justify-center -my-2 relative z-0">
                      <ArrowDown className="w-6 h-6 text-purple-500/50" />
                    </div>

                    {/* Step 4: AI Need Intelligence */}
                    <div className="relative z-10 flex flex-col gap-4 p-4 bg-purple-950/20 rounded-lg border border-purple-500/30">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-purple-900/30 flex items-center justify-center shrink-0 border border-purple-500/50">
                          <Brain className="w-5 h-5 text-purple-400" />
                        </div>
                        <span className="text-xs font-semibold text-purple-500 uppercase tracking-wider">4. AI Need Intelligence</span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="bg-slate-900/50 p-3 rounded border border-red-500/30 border-l-4 border-l-red-500">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-xs text-slate-400 font-bold uppercase">🔴 Urgency</span>
                            <span className="text-red-400 font-bold">{structuredData.ai_scores.urgency.score}</span>
                          </div>
                          <p className="text-[10px] text-slate-300">{structuredData.ai_scores.urgency.reason}</p>
                        </div>

                        <div className="bg-slate-900/50 p-3 rounded border border-yellow-500/30 border-l-4 border-l-yellow-500">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-xs text-slate-400 font-bold uppercase">🟡 Impact</span>
                            <span className="text-yellow-400 font-bold">{structuredData.ai_scores.impact.score}</span>
                          </div>
                          <p className="text-[10px] text-slate-300">{structuredData.ai_scores.impact.reason}</p>
                        </div>

                        <div className="bg-slate-900/50 p-3 rounded border border-blue-500/30 border-l-4 border-l-blue-500">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-xs text-slate-400 font-bold uppercase">🔵 Neglect</span>
                            <span className="text-blue-400 font-bold">{structuredData.ai_scores.neglect.score}</span>
                          </div>
                          <p className="text-[10px] text-slate-300">{structuredData.ai_scores.neglect.reason}</p>
                        </div>
                      </div>
                    </div>

                  </div>

                  {!matched ? (
                    <button onClick={findMatch} className="w-full mt-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-md transition-all flex items-center justify-center gap-2 text-sm shadow-[0_0_15px_rgba(34,211,238,0.4)]">
                      <Users className="w-4 h-4" /> Instant Match via Swarm AI
                    </button>
                  ) : (
                    <div className="mt-6 p-4 border border-green-500/50 bg-green-950/30 rounded-lg flex flex-col gap-2">
                       <span className="text-green-400 font-bold flex items-center gap-2"><CheckCircle2 className="w-5 h-5"/> Swarm Match Found!</span>
                       <p className="text-sm text-slate-300">Allocated to <span className="font-bold text-white">{matchedVol?.name} ({matchedVol?.distance})</span></p>
                       <p className="text-xs text-slate-400 border-l-2 border-green-500/50 pl-2">Assigned because volunteer is closest, has {matchedVol?.role.toLowerCase()} skills, and is currently available.</p>
                       <button className="w-full mt-3 py-2 bg-green-600 hover:bg-green-500 text-white font-bold rounded-md transition-all flex items-center justify-center gap-2 text-sm">
                        <Send className="w-4 h-4" /> Dispatch Request
                      </button>
                    </div>
                  )}
                </div>
              )}
            </GlassCard>
          </div>

          {/* Right Column - Contact Directory & Predictive Insights */}
          <div className="flex flex-col gap-8">
            <GlassCard className="p-6 relative overflow-hidden">
              {/* Subdued map background */}
              <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none" />

              <h2 className="text-xl font-bold text-white mb-2 relative z-10 flex items-center gap-2">
                <Users className="text-blue-400 w-5 h-5" /> Local Responders
              </h2>
              <p className="text-slate-400 text-sm mb-6 relative z-10">Directly contact verified volunteers in your sector.</p>

              <div className="space-y-4 relative z-10">
                {volunteers.map((vol, idx) => (
                  <div key={idx} className="bg-slate-950/80 border border-white/5 p-4 rounded-lg flex items-center justify-between hover:border-white/20 transition-colors">
                    <div>
                      <h4 className="text-white font-semibold flex items-center gap-2">
                        {vol.name} <span className="text-xs text-slate-500 font-normal">({vol.distance})</span>
                      </h4>
                      <p className="text-sm text-cyan-400">{vol.role}</p>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-md text-sm font-medium transition-colors border border-slate-600">
                      <Phone className="w-4 h-4 text-green-400" />
                      <span className="hidden sm:inline">Call</span>
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg flex items-start gap-3 relative z-10">
                <AlertCircle className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                <p className="text-xs text-yellow-400 leading-relaxed">
                  Only contact volunteers for critical needs. Abuse of the direct contact system may result in a temporary ban. For immediate life-threatening situations, always use the SOS broadcast.
                </p>
              </div>
            </GlassCard>

            {/* Predictive Insights */}
            <GlassCard className="p-6 relative overflow-hidden">
              {/* Subtle background glow for AI section */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-3xl pointer-events-none" />
              
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2 relative z-10">
                <Brain className="text-purple-400 w-5 h-5" /> AI Predictive Intelligence
              </h2>
              
              <div className="space-y-4 relative z-10">
                <div className="p-4 bg-slate-900/80 border border-purple-500/30 rounded-lg relative overflow-hidden group hover:border-purple-500/60 transition-colors">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-purple-500"></div>
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-purple-400" />
                    <span className="text-sm font-semibold text-purple-400 uppercase tracking-wider">Area B Forecast</span>
                    <span className="ml-auto text-[10px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded border border-purple-500/30">89% Confidence</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    High chance of <span className="text-white font-medium">food shortage</span> in Area B next week due to broken supply chains detected in recent reports.
                  </p>
                </div>

                <div className="p-4 bg-slate-900/80 border border-yellow-500/30 rounded-lg relative overflow-hidden group hover:border-yellow-500/60 transition-colors">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-yellow-500"></div>
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm font-semibold text-yellow-400 uppercase tracking-wider">Medical Demand</span>
                    <span className="ml-auto text-[10px] bg-yellow-500/20 text-yellow-300 px-2 py-0.5 rounded border border-yellow-500/30">74% Confidence</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Expected 40% spike in <span className="text-white font-medium">medical requests</span> for Sector 4 over the next 48 hours based on localized outbreak indicators.
                  </p>
                </div>
              </div>
            </GlassCard>
            
          </div>

        </div>
      </div>
    </div>
  );
}
