"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, Menu, Globe, ShieldAlert, LogIn, Wifi, LogOut, User as UserIcon } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";
import { useImpact } from "@/context/ImpactContext";

export default function Navbar() {
  const pathname = usePathname();
  const { userRole, setRole } = useImpact();
  const [isOpen, setIsOpen] = useState(false);
  const [isOffline, setIsOffline] = useState(false);

  const links = [
    { name: "NGO Command", href: "/dashboard", icon: Globe, role: "admin" },
    { name: "Field App", href: "/volunteer", icon: Activity, role: "volunteer" },
    { name: "Report Need", href: "/emergency", icon: ShieldAlert, role: "victim" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/10 text-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center neon-shadow group-hover:rotate-12 transition-all">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                ImpactOS
              </span>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              {links.map((link) => {
                const Icon = link.icon;
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={clsx(
                      "flex items-center gap-2 px-3 py-2 rounded-md font-medium text-sm transition-all relative",
                      isActive
                        ? "text-cyan-400 bg-cyan-400/10"
                        : "hover:text-white hover:bg-white/5"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    <div className="flex flex-col items-start leading-none gap-0.5">
                       <span>{link.name}</span>
                       <span className={clsx("text-[9px] uppercase tracking-wider font-bold", isActive ? "text-cyan-500" : "text-slate-500")}>Role: {link.role}</span>
                    </div>
                  </Link>
                );
              })}

              <div className="h-6 w-px bg-white/20 mx-2" />
              
              <button
                onClick={() => setIsOffline(!isOffline)}
                className={clsx(
                  "flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors",
                  isOffline
                    ? "border-red-500/50 text-red-400 bg-red-500/10"
                    : "border-green-500/50 text-green-400 bg-green-500/10"
                )}
              >
                <Wifi className={clsx("w-3 h-3", isOffline && "opacity-50")} />
                {isOffline ? "Offline Mode" : "Synced"}
              </button>

              {userRole ? (
                <div className="flex items-center gap-3 ml-4 pl-4 border-l border-white/10">
                  <div className="flex flex-col items-end">
                    <span className="text-xs font-bold text-white uppercase tracking-tighter">{userRole}</span>
                    <button 
                      onClick={() => setRole(null)}
                      className="text-[10px] text-slate-400 hover:text-red-400 flex items-center gap-1 transition-colors"
                    >
                      <LogOut className="w-2.5 h-2.5" /> Sign Out
                    </button>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center">
                    <UserIcon className="w-4 h-4 text-cyan-400" />
                  </div>
                </div>
              ) : (
                <Link href="/login">
                  <button className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-bold rounded-md transition-all ml-4 shadow-[0_0_15px_rgba(34,211,238,0.3)]">
                    <LogIn className="w-4 h-4" /> Sign In
                  </button>
                </Link>
              )}
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={clsx(
                    "flex items-center gap-2 px-3 py-2 rounded-md font-medium text-base",
                    isActive
                      ? "text-cyan-400 bg-cyan-400/10"
                      : "text-slate-300 hover:text-white hover:bg-white/5"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <div className="flex flex-col">
                     <span>{link.name}</span>
                     <span className="text-[10px] text-slate-500 uppercase">Role: {link.role}</span>
                  </div>
                </Link>
              );
            })}
             <button
                onClick={() => setIsOffline(!isOffline)}
                className="w-full mt-2 flex items-center justify-center gap-2 px-3 py-2 rounded-md text-sm font-medium border border-white/10 bg-slate-800"
              >
                Status: {isOffline ? "Offline" : "Synced"}
              </button>
              
              {!userRole ? (
                <Link href="/login" onClick={() => setIsOpen(false)}>
                  <button className="w-full mt-2 flex items-center justify-center gap-2 px-3 py-3 rounded-md text-sm font-bold bg-cyan-600 text-white">
                    <LogIn className="w-4 h-4" /> Sign In
                  </button>
                </Link>
              ) : (
                <button 
                  onClick={() => { setRole(null); setIsOpen(false); }}
                  className="w-full mt-2 flex items-center justify-center gap-2 px-3 py-3 rounded-md text-sm font-bold bg-red-900/20 text-red-400 border border-red-500/20"
                >
                  <LogOut className="w-4 h-4" /> Sign Out ({userRole})
                </button>
              )}
          </div>
        </div>
      )}
    </nav>
  );
}
