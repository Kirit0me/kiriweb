// components/BlogFilterUI.jsx
'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import MatrixRain from '@/components/MatrixRain';
import { ArrowLeft, Calendar, Clock, Tag, Search, X } from 'lucide-react';

export default function BlogFilterUI({ posts = [] }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState(null);

  // Extract all unique tags dynamically
  const allTags = useMemo(() => {
    const tagsSet = new Set();
    posts.forEach((post) => {
      post.tags?.forEach((tag) => tagsSet.add(tag));
    });
    return Array.from(tagsSet);
  }, [posts]);

  // Filter posts dynamically on search input & tag selection
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.tags?.some((t) => t.toLowerCase().includes(q));

      const matchesTag = selectedTag ? post.tags?.includes(selectedTag) : true;

      return matchesSearch && matchesTag;
    });
  }, [posts, searchQuery, selectedTag]);

  return (
    <main className="relative min-h-screen text-slate-100 p-6 sm:p-12 selection:bg-emerald-950 selection:text-emerald-300">
      {/* 1. Matrix Digital Rain Canvas */}
      <MatrixRain />

      {/* 2. Background Image Container */}
      <div 
        className="fixed inset-0 -z-20 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-luminosity"
      />
      <div className="fixed inset-0 -z-20 bg-gradient-to-t from-black via-black/85 to-purple-950/70" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Navigation Back Link */}
        <header className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-purple-400 hover:text-emerald-300 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>[ Return to Home ]</span>
          </Link>
        </header>

        {/* Page Header */}
        <section className="mb-10">
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-emerald-400 [text-shadow:_0_0_20px_rgb(52_211_153_/_80%),_0_0_45px_rgb(168_85_247_/_60%)]">
            /blog
          </h1>
          <p className="mt-4 text-sm sm:text-base text-purple-300/70 italic tracking-widest uppercase border-b border-purple-500/20 pb-4">
            — [ technical logs // CTF writeups // personal archives ] —
          </p>
        </section>

        {/* Search Bar & Tag Filter Buttons */}
        <section className="mb-10 space-y-4">
          {/* Live Search Input */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400/60" />
            <input
              type="text"
              placeholder="Search posts by title, summary, or tag..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-black/70 border border-purple-500/30 text-slate-100 placeholder-purple-300/40 focus:outline-none focus:border-emerald-400 backdrop-blur-xl transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Tag Filter Buttons */}
          {allTags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-xs uppercase tracking-wider text-purple-300/60 font-mono mr-1">
                Filter by Tag:
              </span>
              
              <button
                onClick={() => setSelectedTag(null)}
                className={`text-xs px-3.5 py-1.5 rounded-full border transition-all ${
                  selectedTag === null
                    ? 'bg-emerald-950 border-emerald-400 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                    : 'bg-black/40 border-purple-500/20 text-slate-400 hover:border-purple-400'
                }`}
              >
                All Posts ({posts.length})
              </button>

              {allTags.map((tag) => {
                const isSelected = selectedTag === tag;
                return (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(isSelected ? null : tag)}
                    className={`inline-flex items-center gap-1.5 text-xs px-3.5 py-1.5 rounded-full border transition-all ${
                      isSelected
                        ? 'bg-emerald-950 border-emerald-400 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                        : 'bg-black/50 border-purple-500/30 text-purple-300 hover:border-purple-400'
                    }`}
                  >
                    <Tag className="w-3 h-3 text-emerald-400" />
                    {tag}
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Rendered Post Cards */}
        <div className="space-y-6">
          {filteredPosts.length === 0 ? (
            <div className="p-12 rounded-3xl bg-black/60 border border-purple-500/20 text-center text-slate-400 backdrop-blur-xl">
              <p className="text-lg">No logs found matching your criteria.</p>
              {(searchQuery || selectedTag) && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedTag(null);
                  }}
                  className="mt-4 text-sm text-emerald-400 hover:underline inline-block"
                >
                  Clear search & filters
                </button>
              )}
            </div>
          ) : (
            filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="group relative p-6 sm:p-8 rounded-3xl bg-black/60 border border-purple-500/20 hover:border-emerald-500/50 backdrop-blur-xl transition-all hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]"
              >
                <Link href={`/blog/${post.slug}`}>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-purple-400/80 mb-3">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-emerald-400" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-100 group-hover:text-emerald-300 transition-colors mb-3">
                    {post.title}
                  </h2>

                  <p className="text-sm sm:text-base text-slate-300/80 leading-relaxed mb-4">
                    {post.summary}
                  </p>

                  <div className="flex flex-wrap items-center gap-2">
                    {post.tags?.map((tag) => (
                      <span
                        key={tag}
                        className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border ${
                          selectedTag === tag
                            ? 'bg-emerald-950 border-emerald-400 text-emerald-300'
                            : 'bg-purple-950/40 border-purple-500/30 text-purple-300'
                        }`}
                      >
                        <Tag className="w-3 h-3 text-emerald-400" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              </article>
            ))
          )}
        </div>
      </div>
    </main>
  );
}