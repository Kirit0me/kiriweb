// app/page.jsx
'use client';

import { useState, useRef, useEffect } from 'react';
import CyberpunkMeshBG from '@/components/CyberpunkMeshBG';
import { 
  Volume2, 
  VolumeX, 
  Terminal, 
  BookOpen, 
  Gamepad2, 
  Bot, 
  Film, 
  CheckSquare 
} from 'lucide-react';

// Brand SVG Icons to prevent lucide-react missing export errors
const SocialIcons = {
  Github: (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  ),
  Linkedin: (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  Instagram: (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  ),
  AniList: (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.361 2.972h3.626l6.83 18.056h-3.901l-1.428-3.903H6.853l-1.397 3.903H1.5L6.361 2.972zm2.843 11.026l-1.841-5.115-1.808 5.115h3.649zM18.89 12.18h3.61v8.848h-3.61V12.18z" />
    </svg>
  ),
  Letterboxd: (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor">
      <circle cx="7" cy="12" r="4" opacity="0.8" />
      <circle cx="12" cy="12" r="4" opacity="0.9" />
      <circle cx="17" cy="12" r="4" opacity="0.8" />
    </svg>
  ),
  Lastfm: (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor">
      <path d="M10.222 15.011c0-1.706 1.056-2.583 2.502-2.583 1.341 0 2.052.71 2.763 2.112l.628 1.258c.895 1.788 2.378 3.027 5.122 3.027 3.007 0 4.763-1.828 4.763-4.529 0-3.13-2.298-4.59-4.839-4.59-1.259 0-2.399.366-3.171.954l-.407-.813c-.223-.427-.589-.793-1.32-.793h-1.503l-1.016 2.032h1.361l.508 1.016c-.955 1.28-2.316 1.829-3.921 1.829-2.926 0-4.998-1.991-4.998-5.323 0-3.332 2.072-5.323 4.998-5.323 2.215 0 3.759 1.158 4.226 2.804l2.133-.528c-.67-2.784-3.088-4.328-6.359-4.328-4.307 0-7.395 2.825-7.395 7.375 0 4.55 3.088 7.375 7.395 7.375 2.052 0 3.86-.772 5.039-2.194l-.325-.65c-.569-1.138-1.219-1.666-2.073-1.666-1.016 0-1.646.671-1.646 1.89 0 1.239.772 1.889 2.073 1.889 1.95 0 3.129-.935 3.738-2.154l-.06-.06c.203-.305.284-.691.284-1.077 0-1.747-1.219-2.601-2.926-2.601-1.605 0-2.824.813-3.616 2.093l-.224-.447h-2.133v1.869z" />
    </svg>
  ),
};

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // --- Hydration-Safe Title Scramble ---
  const targetTitle = 'kirit0me';
  const [displayTitle, setDisplayTitle] = useState(targetTitle);
  const [mounted, setMounted] = useState(false);
  const glyphs = '01#X@!$%&?/~<>{}[]*+';

  useEffect(() => {
    setMounted(true);
    
    let step = 0;
    const interval = setInterval(() => {
      setDisplayTitle(
        targetTitle
          .split('')
          .map((char, index) => {
            if (index < step) return targetTitle[index];
            return glyphs[Math.floor(Math.random() * glyphs.length)];
          })
          .join('')
      );
      if (step >= targetTitle.length) clearInterval(interval);
      step += 1 / 3;
    }, 45);

    return () => clearInterval(interval);
  }, []);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const navLinks = [
    { name: 'blogs', href: '/blog', icon: Terminal },
    // { name: 'novel', href: '/novel', icon: BookOpen },
    { name: 'media', href: '/media', icon: Film },
    { name: 'bot', href: '/bot', icon: Bot },
    // { name: 'games', href: '/games', icon: Gamepad2 },
    // { name: 'to-do', href: '/todo', icon: CheckSquare },
  ];

  const socials = [
    { name: 'GitHub', href: 'https://github.com/kirit0me', icon: SocialIcons.Github },
    { name: 'LinkedIn', href: 'https://linkedin.com/in/kirit0me', icon: SocialIcons.Linkedin },
    { name: 'Instagram', href: 'https://instagram.com/kirit0me', icon: SocialIcons.Instagram },
    { name: 'AniList', href: 'https://anilist.co/user/Kirit0me', icon: SocialIcons.AniList },
    { name: 'Letterboxd', href: 'https://letterboxd.com/kirit0me', icon: SocialIcons.Letterboxd },
    { name: 'Last.fm', href: 'https://last.fm/user/kirigay', icon: SocialIcons.Lastfm },
  
  ];

  return (
    <main className="relative min-h-screen flex flex-col justify-between p-6 sm:p-10 text-slate-100 selection:bg-emerald-950 selection:text-emerald-300">
      {/* Dynamic Cyberpunk Shader Background */}
      <CyberpunkMeshBG bgUrl="/tokyo.webp" />

      {/* Ambient Audio Player */}
      <audio ref={audioRef} loop src="/nobody.mp3" />

      {/* Header - Social Links + Audio Toggle */}
      <header className="flex flex-wrap items-center justify-between gap-4 w-full max-w-7xl mx-auto z-10">
        {/* Social Icons Bar */}
        <div className="flex items-center gap-1 sm:gap-2 p-1.5 rounded-full bg-black/60 border border-purple-500/30 backdrop-blur-md shadow-[0_0_15px_rgba(168,85,247,0.15)]">
          {socials.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                title={item.name}
                className="p-2 text-slate-300 hover:text-emerald-300 hover:bg-purple-950/50 rounded-full transition-all hover:scale-110"
              >
                <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="sr-only">{item.name}</span>
              </a>
            );
          })}
        </div>

        {/* Audio Toggle */}
        <button
          onClick={toggleAudio}
          className="flex items-center gap-2.5 text-sm bg-black/60 border border-emerald-500/30 px-5 py-2 rounded-full hover:border-purple-400 hover:bg-purple-950/40 backdrop-blur-md transition-all text-emerald-300 hover:text-purple-300 shadow-[0_0_15px_rgba(16,185,129,0.2)] tracking-wide"
        >
          {isPlaying ? (
            <Volume2 className="w-4 h-4 text-emerald-400 animate-pulse" />
          ) : (
            <VolumeX className="w-4 h-4 text-slate-500" />
          )}
          <span className="italic">{isPlaying ? 'AUDIO: ON' : 'AUDIO: MUTED'}</span>
        </button>
      </header>

      {/* Centerpiece */}
      <section className="flex flex-col items-center justify-center my-auto text-center z-10 px-4">
        <h1
          className="text-7xl sm:text-9xl md:text-[12rem] font-bold tracking-tight text-emerald-400 select-none 
          drop-shadow-[0_0_35px_rgba(168,85,247,0.85)] 
          [text-shadow:_0_0_20px_rgb(52_211_153_/_90%),_0_0_45px_rgb(168_85_247_/_80%),_0_0_80px_rgb(147_51_234_/_60%)] 
          hover:[text-shadow:3px_0_0_#34d399,-3px_0_0_#a855f7,0_0_60px_#a855f7]
          transition-all cursor-default"
          suppressHydrationWarning
        >
          {displayTitle}
        </h1>

        <p className="mt-6 text-sm sm:text-base md:text-lg text-emerald-300/80 italic tracking-[0.3em] uppercase drop-shadow-[0_0_12px_rgba(168,85,247,0.7)]">
          — [ reader // gamer // creator? ] —
        </p>
      </section>

      {/* Navigation Dock */}
      <footer className="w-full max-w-5xl mx-auto z-10">
        <nav className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-3xl bg-black/80 backdrop-blur-2xl shadow-[0_0_35px_rgba(0,0,0,0.9)]">
          {navLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.name}
                href={item.href}
                className="flex items-center gap-3 px-6 py-3 text-base sm:text-lg font-medium text-slate-300 hover:text-emerald-300 hover:bg-emerald-950/40 rounded-2xl transition-all hover:shadow-[0_0_20px_rgba(16,185,129,0.2)] group tracking-wide"
              >
                <Icon className="w-5 h-5 text-purple-400/80 group-hover:text-emerald-400 transition-colors" />
                <span>{item.name}</span>
              </a>
            );
          })}
        </nav>
      </footer>
    </main>
  );
}