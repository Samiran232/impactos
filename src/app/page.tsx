import Link from "next/link";
import { ArrowRight, BrainCircuit, Users, HeartPulse, Shield, MapPin, Database } from "lucide-react";
import GlassCard from "@/components/GlassCard";

export default function Home() {
  return (
    <div 
      className="w-full flex flex-col items-center overflow-x-hidden"
      style={{ backgroundImage: "linear-gradient(to bottom, rgba(2, 6, 23, 0.8), rgba(2, 6, 23, 1)), url('/bg-landing.png')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
    >
      {/* Hero Section */}
      <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32 flex flex-col items-center text-center mt-8">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-cyan-900/20 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-8">
          <BrainCircuit className="w-4 h-4" />
          <span>Next-Gen Crisis Management</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 mt-4">
          <span className="block text-white">ImpactOS</span>
          <span className="block mt-2 text-gradient">A Living Map of Human Need & Action</span>
        </h1>
        
        <p className="mt-6 text-xl text-slate-300 max-w-4xl mb-10 leading-relaxed font-light">
          <strong>ImpactOS</strong> is a revolutionary platform designed to streamline humanitarian aid during crises. 
          By bridging the gap between chaotic on-ground data and rapid response teams, we empower NGOs to make life-saving decisions instantly. 
          Our simulated AI engine parses messy text reports, categorizes urgencies, and actively routes nearby volunteers to those in need—all while supporting offline environments.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 items-center mt-4">
          <Link href="/login" className="w-full sm:w-auto">
            <button className="w-full px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold rounded-lg shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all flex items-center justify-center gap-2">
              Get Started / Sign In
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
          <Link href="/dashboard" className="w-full sm:w-auto">
            <button className="w-full px-8 py-4 glass-button font-semibold rounded-lg text-white flex items-center justify-center gap-2">
              View NGO Dashboard
            </button>
          </Link>
          <Link href="/volunteer" className="w-full sm:w-auto">
            <button className="w-full px-8 py-4 glass-button font-semibold rounded-lg text-slate-300 flex items-center justify-center gap-2">
              Join as Volunteer
              <Users className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">Core Technology</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <GlassCard glow="cyan" className="flex flex-col items-start hover:-translate-y-2 transition-transform duration-300">
            <div className="p-3 bg-cyan-500/20 rounded-lg mb-4 text-cyan-400">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">AI Need Detection</h3>
            <p className="text-slate-400 text-sm">Translates chaotic SMS and text logs into structured urgency models instantly.</p>
          </GlassCard>

          <GlassCard glow="blue" className="flex flex-col items-start hover:-translate-y-2 transition-transform duration-300">
            <div className="p-3 bg-blue-500/20 rounded-lg mb-4 text-blue-400">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Smart Allocation</h3>
            <p className="text-slate-400 text-sm">Routes nearby volunteers based on skill matching and real-time physical proximity.</p>
          </GlassCard>
          
          <GlassCard glow="yellow" className="flex flex-col items-start hover:-translate-y-2 transition-transform duration-300">
            <div className="p-3 bg-yellow-500/20 rounded-lg mb-4 text-yellow-400">
              <Database className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Offline-first Support</h3>
            <p className="text-slate-400 text-sm">Ensures data collection continues in low-connectivity disaster regions.</p>
          </GlassCard>

          <GlassCard glow="red" className="flex flex-col items-start hover:-translate-y-2 transition-transform duration-300">
            <div className="p-3 bg-red-500/20 rounded-lg mb-4 text-red-400">
              <HeartPulse className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Crisis Alerts</h3>
            <p className="text-slate-400 text-sm">Predicts escalating situations before they break, highlighting severe hotspots.</p>
          </GlassCard>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="w-full bg-slate-900 border-y border-white/5 py-24 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-blue-900/10 rounded-full blur-[100px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-10">How ImpactOS Works</h2>
              
              <div className="space-y-8 relative">
                <div className="absolute left-6 top-10 bottom-10 w-0.5 bg-slate-800" />
                
                <div className="relative flex gap-6 z-10">
                  <div className="w-12 h-12 rounded-full bg-slate-800 border-2 border-slate-600 flex items-center justify-center shrink-0">
                    <span className="font-bold text-slate-300">1</span>
                  </div>
                  <div className="pt-2">
                    <h4 className="text-xl font-semibold text-white mb-2">Data Collection & Ingestion</h4>
                    <p className="text-slate-400">Citizens report via SMS, Web, or voice. Ground teams log messy field data entirely offline.</p>
                  </div>
                </div>
                
                <div className="relative flex gap-6 z-10">
                  <div className="w-12 h-12 rounded-full bg-cyan-900 border-2 border-cyan-500 flex items-center justify-center shrink-0 text-cyan-400 neon-shadow">
                    <span className="font-bold">2</span>
                  </div>
                  <div className="pt-2">
                    <h4 className="text-xl font-semibold text-white mb-2">Simulated AI Processing</h4>
                    <p className="text-slate-400">Our parser cleans natural language text (e.g. "famly size 5 no fud") into strict JSON parameters and assigns a priority score.</p>
                  </div>
                </div>
                
                <div className="relative flex gap-6 z-10">
                  <div className="w-12 h-12 rounded-full bg-slate-800 border-2 border-slate-600 flex items-center justify-center shrink-0">
                    <span className="font-bold text-slate-300">3</span>
                  </div>
                  <div className="pt-2">
                    <h4 className="text-xl font-semibold text-white mb-2">Volunteer Deployment</h4>
                    <p className="text-slate-400">Micro-tasks are instantly pushed to the mobile apps of relevant nearby volunteers.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <GlassCard className="relative z-10 bg-slate-900/60 p-8 shadow-2xl border-cyan-500/20">
                <div className="flex flex-col gap-6">
                  <div className="bg-slate-950 p-4 rounded-lg font-mono text-xs text-slate-400 border border-white/5">
                    <p className="text-slate-500 mb-2">Raw SMS input:</p>
                    <p className="text-white">"famly size 5 no fud 2 dys. need hlp at block c"</p>
                  </div>
                  <div className="flex justify-center -my-2 text-cyan-500">
                    <ArrowRight className="w-6 h-6 rotate-90 lg:rotate-0" />
                  </div>
                  <div className="bg-slate-950 p-4 rounded-lg font-mono text-xs text-cyan-400 border border-cyan-500/20">
                    <p className="text-slate-500 mb-2">Structured Output:</p>
                    {`{
  "location": "block c",
  "family_size": 5,
  "issue": "food shortage",
  "urgency": "high",
  "days_without": 2
}`}
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
