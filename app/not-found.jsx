'use client';

import Link from 'next/link';
import { ArrowLeft, Terminal, AlertTriangle } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center p-6 text-slate-100 bg-gradient-to-br from-purple-950 via-slate-950 to-black selection:bg-purple-900 selection:text-purple-200 overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-purple-600/10 blur-3xl pointer-events-none -z-10" />

      {/* Screen Border Glow Frame */}
      <div className="fixed inset-0 pointer-events-none border-2 sm:border-4 border-purple-500/40 z-50" />

      {/* Center 404 Glass Card */}
      <div className="max-w-xl w-full p-8 sm:p-12 rounded-3xl bg-black/80 border border-purple-500/30 backdrop-blur-2xl shadow-[0_0_60px_rgba(168,85,247,0.2)] text-center relative z-10">
        
        {/* Status Indicator Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-xs text-purple-300 font-mono mb-8">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
          <span>404</span>
        </div>

        {/* Cyber Title */}
        <h1 className="text-7xl sm:text-8xl font-black text-emerald-400 tracking-tight mb-4 [text-shadow:_0_0_20px_rgb(52_211_153_/_80%),_0_0_40px_rgb(168_85_247_/_60%)]">
          Oops..!
        </h1>

        {/* Primary Message */}
        <p className="text-xl sm:text-2xl font-bold text-slate-100 mb-2">
          Non-existent or Coming Soon.
        </p>

        {/* Subtitle / Terminal hint */}
        <p className="text-sm sm:text-base text-purple-300/70 font-mono mb-10">
         Either I am procrastinating or you are going where you aren't supposed to.
        </p>

        {/* Back Home Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 hover:text-slate-100 hover:bg-emerald-900/60 hover:border-emerald-400 font-medium transition-all shadow-[0_0_20px_rgba(16,185,129,0.2)] group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>[ Return to Base ]</span>
        </Link>
      </div>
    </main>
  );
}