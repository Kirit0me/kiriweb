// app/novel/page.jsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  ArrowLeft, 
  BookOpen, 
  ChevronLeft, 
  ChevronRight, 
  Settings, 
  Type, 
  Maximize2, 
  Minimize2,
  Bookmark
} from 'lucide-react';

export default function NovelPage() {
  // Sample Chapter Data
  const chapters = [
    {
      id: 1,
      title: 'Chapter 01 // test',
      date: 'Aug 02, 2026',
      content: `undercity.`,
    },
    {
      id: 2,
      title: 'Chapter 02 // test2',
      date: 'Aug 05, 2026',
      content: `ur mom'`,
    },
  ];

  // Reader Customization State
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [fontSize, setFontSize] = useState('text-lg'); // text-base, text-lg, text-xl
  const [isWideView, setIsWideView] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const currentChapter = chapters[activeChapterIndex];

  return (
    <main className="relative min-h-screen text-slate-100 p-4 sm:p-8 selection:bg-purple-900 selection:text-purple-200 bg-gradient-to-br from-purple-950 via-slate-950 to-black">
      {/* Background Ambient Radial Glow */}
      <div className="fixed top-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-purple-900/20 blur-3xl pointer-events-none -z-10" />

      {/* Screen Border Glow Frame */}
      <div className="fixed inset-0 pointer-events-none border-2 sm:border-4 border-purple-500/40 z-50 shadow-[inset_0_0_60px_rgba(168,85,247,0.15)]" />

      <div className={`mx-auto relative z-10 transition-all duration-300 ${isWideView ? 'max-w-6xl' : 'max-w-4xl'}`}>
        
        {/* Top Header Navigation */}
        <header className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm bg-black/80 border border-purple-500/30 px-5 py-2.5 rounded-full hover:border-purple-400 hover:bg-purple-950/40 backdrop-blur-md transition-all text-purple-300 hover:text-purple-100 group shadow-[0_0_20px_rgba(168,85,247,0.15)]"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform text-purple-400" />
            <span>[ Return Home ]</span>
          </Link>

          {/* Reader Controls Toggle */}
          <div className="relative">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="flex items-center gap-2 text-xs font-mono bg-black/80 border border-purple-500/30 px-4 py-2.5 rounded-full hover:border-purple-400 text-purple-300 backdrop-blur-md transition-all"
            >
              <Settings className="w-4 h-4 text-purple-400" />
              <span>[ Reader Options ]</span>
            </button>

            {/* Quick Settings Dropdown */}
            {showSettings && (
              <div className="absolute right-0 mt-3 w-64 p-4 rounded-2xl bg-black/90 border border-purple-500/40 backdrop-blur-2xl shadow-2xl z-30 space-y-4">
                <div>
                  <label className="text-xs font-mono text-purple-300/80 mb-2 block flex items-center gap-1.5">
                    <Type className="w-3.5 h-3.5" /> Font Size
                  </label>
                  <div className="flex gap-2">
                    {['text-base', 'text-lg', 'text-xl'].map((size) => (
                      <button
                        key={size}
                        onClick={() => setFontSize(size)}
                        className={`flex-1 py-1.5 rounded-lg border text-xs font-mono transition-all ${
                          fontSize === size
                            ? 'bg-purple-900/60 border-purple-400 text-purple-200'
                            : 'border-purple-500/20 text-slate-400 hover:text-purple-300'
                        }`}
                      >
                        {size === 'text-base' ? 'S' : size === 'text-lg' ? 'M' : 'L'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono text-purple-300/80 mb-2 block flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" /> Layout Width
                  </label>
                  <button
                    onClick={() => setIsWideView(!isWideView)}
                    className="w-full py-1.5 rounded-lg border border-purple-500/30 bg-purple-950/40 text-xs font-mono text-purple-300 hover:border-purple-400 flex items-center justify-center gap-2"
                  >
                    {isWideView ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                    <span>{isWideView ? 'Standard Width' : 'Expanded View'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Novel Series Banner / Meta Header */}
        <section className="mb-10 text-center border-b border-purple-500/20 pb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/30 text-xs text-purple-300 font-mono mb-4">
            <Bookmark className="w-3.5 h-3.5 text-purple-400" />
            <span>ORIGINAL NOVEL ARCHIVE</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-purple-200 [text-shadow:_0_0_20px_rgb(168_85_247_/_80%)] tracking-tight">
            Upcoming Cyberpunk Web Novel
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-purple-300/70 italic tracking-[0.2em] uppercase">
            — [ cyberpunk // web novel // ongoing ] —
          </p>
        </section>

        {/* Chapter Selection Dropdown / Selector Bar */}
        <section className="mb-8 flex flex-wrap items-center justify-between gap-4 bg-black/60 border border-purple-500/30 p-3 sm:p-4 rounded-2xl backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-purple-400" />
            <select
              value={activeChapterIndex}
              onChange={(e) => setActiveChapterIndex(Number(e.target.value))}
              className="bg-purple-950/60 border border-purple-500/30 text-purple-200 rounded-xl px-4 py-2 font-mono text-sm focus:outline-none focus:border-purple-400 cursor-pointer"
            >
              {chapters.map((ch, idx) => (
                <option key={ch.id} value={idx} className="bg-slate-950 text-slate-100">
                  {ch.title}
                </option>
              ))}
            </select>
          </div>

          <span className="text-xs font-mono text-purple-300/60">
            {currentChapter.date}
          </span>
        </section>

        {/* Chapter Content Reader Card */}
        <article className="p-8 sm:p-14 rounded-3xl bg-black/80 border border-purple-500/30 backdrop-blur-2xl shadow-[0_0_60px_rgba(168,85,247,0.15)] mb-12">
          <h2 className="text-2xl sm:text-4xl font-bold text-purple-300 font-mono mb-8 border-b border-purple-500/20 pb-4">
            {currentChapter.title}
          </h2>

          <div className={`space-y-6 text-slate-300 leading-relaxed font-serif ${fontSize}`}>
            {currentChapter.content.split('\n\n').map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </article>

        {/* Prev / Next Chapter Navigation Dock */}
        <footer className="flex items-center justify-between gap-4 border-t border-purple-500/20 pt-6">
          <button
            disabled={activeChapterIndex === 0}
            onClick={() => setActiveChapterIndex((prev) => Math.max(0, prev - 1))}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-black/80 border border-purple-500/30 text-purple-300 hover:border-purple-400 disabled:opacity-30 disabled:pointer-events-none font-mono text-sm transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous Chapter</span>
          </button>

          <button
            disabled={activeChapterIndex === chapters.length - 1}
            onClick={() => setActiveChapterIndex((prev) => Math.min(chapters.length - 1, prev + 1))}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-purple-950/60 border border-purple-500/40 text-purple-200 hover:border-purple-400 disabled:opacity-30 disabled:pointer-events-none font-mono text-sm transition-all"
          >
            <span>Next Chapter</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </footer>

      </div>
    </main>
  );
}