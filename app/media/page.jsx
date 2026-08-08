// app/media/page.jsx
'use client';

import Link from 'next/link';
import { ArrowLeft, Music, Sparkles } from 'lucide-react';

export default function MediaPage() {
  // Spotify Playlist Embed IDs
  const playlists = [
    { title: 'Comprehensive Guide to Anime Music', spotifyId: '5tFsxCyKNMTYwkNmHnNnho' },
    { title: 'Shit just makes/breaks my day', spotifyId: '0mysMLzQnvK3fWlaikDgrn' },
    { title: 'Desi Hip Hop', spotifyId: '7uSb2BMniLFisV7SW534Ut' },
    { title: 'Nightcore Hype', spotifyId: '6DQs4N29nRVkZK3oGME4ny' },
    { title: 'Vocaloid', spotifyId: '23GOxcUgx79icOMD6a4Sbv' },
    { title: 'Metal Bangers', spotifyId: '64O61Kc3B1f8TZVRh5atRX' },
  ];

  // Top 3 Media Categories Data
  const topThrees = [
    {
      category: 'Top 3 Anime',
      items: [
        { title: 'K-on', image: '/media/anime1.webp' },
        { title: 'Psycho Pass', image: '/media/anime2.webp' },
        { title: 'One Outs', image: '/media/anime3.webp' },
      ],
    },
    {
      category: 'Top 3 Music Albums',
      items: [
        { title: 'Meteora - Linkin Park', image: '/media/album1.webp' },
        { title: 'The Eminem Show - Eminem', image: '/media/album2.webp' },
        { title: 'Togeari - Togeari Togenashi', image: '/media/album3.webp' },
      ],
    },
    {
      category: 'Top 3 Movies',
      items: [
        { title: 'Matrix', image: '/media/movie1.webp' },
        { title: 'Butterfly Effect', image: '/media/movie2.webp' },
        { title: 'Shawshank Redemption', image: '/media/movie3.webp' },
      ],
    },
    {
      category: 'Top 3 Games',
      items: [
        { title: 'Lies of P', image: '/media/game1.webp' },
        { title: 'Clair Obscur - Expedition 33', image: '/media/game2.webp' },
        { title: 'Sanabi', image: '/media/game3.webp' },
      ],
    },
    {
      category: 'Top 3 Web Novels',
      items: [
        { title: 'Mother of Learning', image: '/media/webnovel1.webp' },
        { title: 'Release that Witch', image: '/media/webnovel2.webp' },
        { title: 'My House of Horrors', image: '/media/webnovel3.webp' },
      ],
    },
    {
      category: 'Top 3 Books',
      items: [
        { title: 'The Crippled God - Steven Erikson', image: '/media/book1.webp' },
        { title: 'Ubik - Philip K. Dick', image: '/media/book2.webp' },
        { title: 'Words of Radiance - Brandon Sanderson', image: '/media/book3.webp' },
      ],
    },
    {
      category: 'Top 3 Manga',
      items: [
        { title: 'Vagabond', image: '/media/manga1.webp' },
        { title: 'Kingdom', image: '/media/manga2.webp' },
        { title: 'Oyasumi Punpun', image: '/media/manga3.webp' },
      ],
    },
    {
      category: 'Top 3 Webtoons',
      items: [
        { title: 'Hand Jumper', image: '/media/webtoon1.webp' },
        { title: 'Bastard', image: '/media/webtoon2.webp' },
        { title: 'Purple Hyacinth', image: '/media/webtoon3.webp' },
      ],
    },
    {
      category: 'Top 3 Manhwa/Manhua',
      items: [
        { title: 'Omniscient Readers Viewpoint', image: '/media/manhwa1.webp' },
        { title: 'Versatile Mage', image: '/media/manhwa2.webp' },
        { title: 'Tower of God', image: '/media/manhwa3.webp' },
      ],
    },
  ];

return (
    <main className="relative min-h-screen text-slate-100 p-4 sm:p-8 selection:bg-amber-950 selection:text-amber-200 lg:overflow-hidden">
      {/* Background Image Backdrop */}
      <div 
        className="fixed inset-0 -z-20 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-luminosity"
        style={{ backgroundImage: `url('/media-bg.webp')` }} 
      />

      {/* Dark Ambient Amber Overlay */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-amber-950/80 via-black/90 to-slate-950/95" />

      {/* Screen Border Glow Frame */}
      <div className="fixed inset-0 pointer-events-none border-2 sm:border-4 border-amber-400/50 z-50 shadow-[inset_0_0_60px_rgba(251,191,36,0.15)]" />

      <div className="max-w-[1650px] mx-auto relative z-10">
        {/* Top Header Navigation */}
        <header className="mb-4 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm bg-black/80 border border-amber-500/30 px-5 py-2.5 rounded-full hover:border-amber-400 hover:bg-amber-950/40 backdrop-blur-md transition-all text-amber-300 hover:text-amber-100 group shadow-[0_0_20px_rgba(251,191,36,0.15)]"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform text-amber-400" />
            <span>[ Return to Base ]</span>
          </Link>
        </header>

        {/* Page Title Header */}
        <section className="mb-6 text-center">
          <h1 className="text-5xl sm:text-7xl font-black text-amber-400 [text-shadow:_0_0_25px_rgb(251_191_36_/_80%),_0_0_50px_rgb(217_119_6_/_60%)] tracking-tight">
            /media
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-amber-200/80 italic tracking-[0.25em] uppercase">
            — [ rotation // top 3 archives // visual shelf ] —
          </p>
        </section>

        {/* ========================================================================= */}
        {/* INDEPENDENT DUAL-COLUMN SCROLL CONTAINERS (DESKTOP)                      */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:h-[calc(100vh-220px)]">
          
          {/* LEFT PARTITION: SPOTIFY PLAYLISTS WITH INDIVIDUAL TITLES */}
          <section className="flex flex-col h-full lg:overflow-y-auto px-2 sm:px-4 scrollbar-thin scrollbar-thumb-amber-500/30">
            <div className="sticky top-0 z-20 bg-black/80 backdrop-blur-md pb-3 mb-6 border-b border-amber-500/30 flex items-center gap-2">
              <Music className="w-6 h-6 text-amber-400" />
              <h2 className="text-2xl sm:text-3xl font-bold text-amber-300">Spotify Rotation</h2>
            </div>

            {/* Spotify List with Titles */}
            <div className="space-y-8 pb-12">
              {playlists.map((pl, idx) => (
                <div key={idx} className="space-y-3">
                  {/* Playlist Heading Title */}
                  <h3 className="text-lg sm:text-xl font-bold font-mono text-amber-300 flex items-center gap-2 pl-1">
                    <span className="text-amber-500">//</span> {pl.title}
                  </h3>

                  {/* Clean Player Embed */}
                  <iframe
                    src={`https://open.spotify.com/embed/playlist/${pl.spotifyId}?utm_source=generator&theme=0`}
                    width="100%"
                    height="160"
                    frameBorder="0"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                    className="rounded-2xl shadow-[0_0_20px_rgba(251,191,36,0.1)] hover:shadow-[0_0_25px_rgba(251,191,36,0.2)] transition-shadow"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* RIGHT PARTITION: TOP 3s CARDS */}
          <section className="flex flex-col h-full lg:overflow-y-auto px-2 sm:px-4 scrollbar-thin scrollbar-thumb-amber-500/30">
            <div className="sticky top-0 z-20 bg-black/80 backdrop-blur-md pb-3 mb-6 border-b border-amber-500/30 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-amber-400" />
              <h2 className="text-2xl sm:text-3xl font-bold text-amber-300">Top 3 Standouts</h2>
            </div>

            <div className="space-y-8 pb-12">
              {topThrees.map((sec) => (
                <div 
                  key={sec.category}
                  className="p-6 sm:p-8 rounded-3xl bg-black/80 border border-amber-500/30 backdrop-blur-2xl hover:border-amber-400 transition-all hover:shadow-[0_0_40px_rgba(251,191,36,0.2)]"
                >
                  <h3 className="text-xl sm:text-2xl font-bold text-amber-300 mb-6 tracking-wide font-mono border-b border-amber-500/20 pb-3">
                    {sec.category}
                  </h3>

                  {/* Desktop: 3 Wide Cover Cards // Mobile: Side-Swipe Carousel */}
                  <div className="flex sm:grid sm:grid-cols-3 gap-4 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0">
                    {sec.items.map((item, index) => (
                      <div
                        key={index}
                        className="group relative min-w-[140px] sm:min-w-0 flex-1 aspect-[2/3] rounded-2xl overflow-hidden border border-amber-500/30 bg-amber-950/20 shadow-xl"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                        
                        {/* Fallback label if image is not yet in public folder */}
                        <div className="absolute inset-0 flex items-center justify-center p-2 text-center text-xs font-mono text-amber-300/60 bg-amber-950/70 -z-10">
                          {item.title}
                        </div>

                        {/* Title Overlay on Hover */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3 text-xs sm:text-sm font-bold text-amber-200 leading-tight">
                          {item.title}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}