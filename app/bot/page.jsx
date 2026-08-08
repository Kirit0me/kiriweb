// app/bot/page.jsx
'use client';

import Link from 'next/link';
import { 
  ArrowLeft, 
  Bot, 
  Gamepad2, 
  BarChart3, 
  Database,  
  ExternalLink, 
  Cpu, 
  Code 
} from 'lucide-react';

export default function BotPage() {
  // Replace this with your actual Discord Bot Invite URL
  const inviteUrl = "https://discord.com/oauth2/authorize?client_id=1531611352970301511&scope=bot&permissions=2150746176";

  // Bot Features Data
// Features List
const features = [
  {
    icon: Gamepad2,
    title: 'Interactive Minigames',
    desc: 'Engaging party games like Blacktea, Movie Quiz, and Geography trivia with real-time scoring.',
  },
  {
    icon: BarChart3,
    title: 'Real-Time Message Pipeline',
    desc: 'Live streaming architecture using Kafka and PySpark for continuous data ingestion.',
  },
  {
    icon: Database,
    title: 'Server Intelligence & Analytics',
    desc: 'Deep analytics tracking topic trends, peak chat activity heatmaps, and user leaderboards.',
  },
];

// Command List
const commands = [
  { 
    name: '/blacktea', 
    desc: 'Really badly made, seriously just use Mudae' 
  },
  { 
    name: '/geo', 
    desc: '245 countries, not the beta male ahh 192 UN countries. U might not knot know 1 or 2.' 
  },
  { 
    name: '/movie', 
    desc: 'Movie quiz, hopefully it joins ur vc and does what its supposed to do. Otherwise the other 3 text based quizes work.' 
  },
  { 
    name: '/help', 
    desc: 'Idk what this does myself' 
  },
  { 
    name: '/analytics ingest', 
    desc: 'Streams up to 1,000,000 historical channel messages into Kafka and PySpark for shallow server analysis.' 
  },
  { 
    name: '/analytics topics', 
    desc: 'bruh and other shit will be on top maybe we get to know the gen z slang here.' 
  },
  { 
    name: '/analytics activity', 
    desc: 'When is the server alive?' 
  },
  { 
    name: '/analytics leaderboard', 
    desc: 'The top are the no lifers' 
  },
];

  return (
    <main className="relative min-h-screen text-slate-100 p-4 sm:p-8 md:p-12 selection:bg-cyan-950 selection:text-cyan-300 bg-gradient-to-br from-cyan-950 via-slate-950 to-black">
      {/* Background Ambient Radial Glow */}
      <div className="fixed top-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-cyan-900/20 blur-3xl pointer-events-none -z-10" />

      {/* Screen Border Glow Frame */}
      <div className="fixed inset-0 pointer-events-none border-2 sm:border-4 border-cyan-400/40 z-50 shadow-[inset_0_0_60px_rgba(34,211,238,0.15)]" />

      <div className="max-w-5xl mx-auto relative z-10 pb-20">
        {/* Navigation Bar */}
        <header className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm bg-black/80 border border-cyan-500/30 px-5 py-2.5 rounded-full hover:border-cyan-400 hover:bg-cyan-950/40 backdrop-blur-md transition-all text-cyan-300 hover:text-cyan-100 group shadow-[0_0_20px_rgba(34,211,238,0.15)]"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform text-cyan-400" />
            <span>[ Return Home ]</span>
          </Link>

          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-xs font-mono text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>STATUS: ONLINE</span>
          </div>
        </header>

        {/* Header Hero Section */}
        <section className="mb-12 text-center p-8 sm:p-12 rounded-3xl bg-black/80 border border-cyan-500/30 backdrop-blur-2xl shadow-[0_0_60px_rgba(34,211,238,0.15)]">
          <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 mb-6 shadow-inner">
            <Bot className="w-12 h-12" />
          </div>

          <h1 className="text-5xl sm:text-7xl font-black text-cyan-300 [text-shadow:_0_0_25px_rgb(34_211_238_/_80%),_0_0_50px_rgb(14_116_144_/_60%)] tracking-tight mb-4">
            Discord Bot
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-8">
            An automated utility bot designed for server administration, CTF event coordination, and developer workflows.
          </p>

          <a
            href={inviteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-cyan-950/80 border border-cyan-400 text-cyan-200 hover:text-white hover:bg-cyan-900/80 font-bold font-mono text-base transition-all shadow-[0_0_30px_rgba(34,211,238,0.25)] hover:shadow-[0_0_40px_rgba(34,211,238,0.4)] hover:scale-105"
          >
            <span>[ Add Bot to Discord ]</span>
            <ExternalLink className="w-4 h-4 text-cyan-400" />
          </a>
        </section>

        {/* Feature Cards Grid */}
        <section className="mb-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-black/70 border border-cyan-500/30 backdrop-blur-xl hover:border-cyan-400 transition-all hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]"
              >
                <Icon className="w-8 h-8 text-cyan-400 mb-4" />
                <h3 className="text-lg font-bold text-cyan-200 mb-2 font-mono">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </section>

        {/* Command Reference List */}
        <section className="p-8 rounded-3xl bg-black/80 border border-cyan-500/30 backdrop-blur-2xl shadow-[0_0_40px_rgba(34,211,238,0.1)]">
          <div className="flex items-center gap-2 border-b border-cyan-500/20 pb-4 mb-6">
            <Code className="w-5 h-5 text-cyan-400" />
            <h2 className="text-2xl font-bold font-mono text-cyan-300">Command Directory</h2>
          </div>

          <div className="space-y-4">
            {commands.map((cmd) => (
              <div
                key={cmd.name}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl bg-cyan-950/20 border border-cyan-500/20 gap-2 hover:border-cyan-400/50 transition-colors"
              >
                <span className="font-mono text-sm text-cyan-300 font-semibold bg-cyan-950/80 px-3 py-1 rounded-md border border-cyan-500/30 w-fit">
                  {cmd.name}
                </span>
                <span className="text-slate-300 text-sm font-sans">{cmd.desc}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}