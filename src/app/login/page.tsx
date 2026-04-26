"use client";

import React, { useState } from "react";
import GlassCard from "@/components/GlassCard";
import { User, ShieldCheck, Mail, Lock, ArrowRight, Phone } from "lucide-react";
import clsx from "clsx";
import Link from "next/link";
import { useImpact } from "@/context/ImpactContext";

export default function LoginPage() {
  const [localRole, setLocalRole] = useState<'user' | 'volunteer'>('user');
  const { setRole } = useImpact();

  return (
    <div
      className="min-h-[calc(100vh-140px)] flex items-center justify-center p-4 relative"
      style={{ backgroundImage: "linear-gradient(to bottom right, rgba(2, 6, 23, 0.9), rgba(2, 6, 23, 0.8)), url('/bg-login.png')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-600/10 blur-[100px] pointer-events-none rounded-full" />

      <GlassCard className="w-full max-w-md p-8 relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-slate-400 text-sm">Sign in to access your dashboard</p>
        </div>

        <div className="flex p-1 bg-slate-950 rounded-lg mb-8 border border-white/5">
          <button
            onClick={() => setLocalRole('user')}
            className={clsx(
              "flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all",
              localRole === 'user' ? "bg-slate-800 text-white shadow-sm" : "text-slate-400 hover:text-white"
            )}
          >
            <User className="w-4 h-4" /> Normal User
          </button>
          <button
            onClick={() => setLocalRole('volunteer')}
            className={clsx(
              "flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-md transition-all",
              localRole === 'volunteer' ? "bg-cyan-900/50 text-cyan-400 shadow-sm border border-cyan-500/20" : "text-slate-400 hover:text-white"
            )}
          >
            <ShieldCheck className="w-4 h-4" /> Volunteer
          </button>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-slate-500" />
              </div>
              <input
                type="email"
                className="w-full bg-slate-900/50 border border-white/10 rounded-md pl-10 pr-4 py-2 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Contact Number</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Phone className="h-5 w-5 text-slate-500" />
              </div>
              <input
                type="tel"
                className="w-full bg-slate-900/50 border border-white/10 rounded-md pl-10 pr-4 py-2 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                placeholder="+91 98765 43210"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-slate-500" />
              </div>
              <input
                type="password"
                className="w-full bg-slate-900/50 border border-white/10 rounded-md pl-10 pr-4 py-2 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                placeholder="••••••••"
              />
            </div>
            <div className="flex justify-end mt-1">
              <a href="#" className="text-xs text-cyan-400 hover:text-cyan-300">Forgot password?</a>
            </div>
          </div>

          <Link href={localRole === 'volunteer' ? '/volunteer' : '/dashboard'} className="block mt-6">
            <button 
              type="button" 
              onClick={() => setRole(localRole === 'volunteer' ? 'volunteer' : 'admin')}
              className="w-full py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-md transition-colors flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(34,211,238,0.2)]"
            >
              Login to Account <ArrowRight className="w-4 h-4" />
            </button>
          </Link>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-xs text-slate-500">
              <span className="bg-slate-900 px-2">OR</span>
            </div>
          </div>

          <button type="button" className="w-full py-3 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-medium rounded-md transition-colors">
            Create New Account
          </button>
        </form>
      </GlassCard>
    </div>
  );
}
