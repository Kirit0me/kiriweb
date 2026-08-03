// app/blog/[slug]/page.jsx
import { getBlogBySlug, getAllBlogs } from '@/lib/md';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import Link from 'next/link';
import { ArrowLeft, Calendar, Tag, Terminal } from 'lucide-react';
import { notFound } from 'next/navigation';

import 'highlight.js/styles/atom-one-dark.css';

// Tag Dynamic Theme System (Unified Palette Across Page & MDX Content)
const tagGlowMap = {
  personal: {
    bgGradient: 'bg-gradient-to-br from-purple-950 via-slate-950 to-black',
    border: 'border-purple-500/50',
    shadow: 'shadow-[0_0_60px_rgba(168,85,247,0.2)]',
    badge: 'border-purple-500/40 text-purple-300 bg-purple-950/40',
    accentText: 'text-purple-300',
    headerText: 'text-purple-300 border-purple-500/30',
    subHeaderText: 'text-purple-200',
    quote: 'border-purple-400 bg-purple-950/20 text-purple-200',
    codeInline: 'bg-purple-950/80 border-purple-500/30 text-purple-300',
    codeBlockBorder: 'border-purple-500/30',
  },
  tech: {
    bgGradient: 'bg-gradient-to-br from-emerald-950 via-slate-950 to-black',
    border: 'border-emerald-500/50',
    shadow: 'shadow-[0_0_60px_rgba(16,185,129,0.2)]',
    badge: 'border-emerald-500/40 text-emerald-300 bg-emerald-950/40',
    accentText: 'text-emerald-300',
    headerText: 'text-emerald-300 border-emerald-500/30',
    subHeaderText: 'text-emerald-200',
    quote: 'border-emerald-400 bg-emerald-950/20 text-emerald-200',
    codeInline: 'bg-emerald-950/80 border-emerald-500/30 text-emerald-300',
    codeBlockBorder: 'border-emerald-500/30',
  },
  reviews: {
    bgGradient: 'bg-gradient-to-br from-amber-950/80 via-slate-950 to-black',
    border: 'border-amber-400/50',
    shadow: 'shadow-[0_0_60px_rgba(251,191,36,0.2)]',
    badge: 'border-amber-400/40 text-amber-300 bg-amber-950/40',
    accentText: 'text-amber-300',
    headerText: 'text-amber-300 border-amber-500/30',
    subHeaderText: 'text-amber-200',
    quote: 'border-amber-400 bg-amber-950/20 text-amber-200',
    codeInline: 'bg-amber-950/80 border-amber-500/30 text-amber-300',
    codeBlockBorder: 'border-amber-500/30',
  },
  promo: {
    bgGradient: 'bg-gradient-to-br from-cyan-950 via-slate-950 to-black',
    border: 'border-cyan-400/50',
    shadow: 'shadow-[0_0_60px_rgba(34,211,238,0.2)]',
    badge: 'border-cyan-400/40 text-cyan-300 bg-cyan-950/40',
    accentText: 'text-cyan-300',
    headerText: 'text-cyan-300 border-cyan-500/30',
    subHeaderText: 'text-cyan-200',
    quote: 'border-cyan-400 bg-cyan-950/20 text-cyan-200',
    codeInline: 'bg-cyan-950/80 border-cyan-500/30 text-cyan-300',
    codeBlockBorder: 'border-cyan-500/30',
  },
  default: {
    bgGradient: 'bg-gradient-to-br from-purple-950 via-slate-950 to-black',
    border: 'border-purple-500/40',
    shadow: 'shadow-[0_0_60px_rgba(168,85,247,0.2)]',
    badge: 'border-purple-500/40 text-purple-300 bg-purple-950/40',
    accentText: 'text-purple-300',
    headerText: 'text-purple-300 border-purple-500/30',
    subHeaderText: 'text-purple-200',
    quote: 'border-purple-400 bg-purple-950/20 text-purple-200',
    codeInline: 'bg-purple-950/80 border-purple-500/30 text-purple-300',
    codeBlockBorder: 'border-purple-500/30',
  },
};

export async function generateStaticParams() {
  const posts = getAllBlogs();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const post = getBlogBySlug(resolvedParams.slug);
  if (!post) return { title: 'Post Not Found' };
  return { title: `${post.frontmatter.title} // kirit0me` };
}

// Helper to construct dynamic MDX components based on the active theme
const getMdxComponents = (theme) => ({
  h1: (props) => (
    <h1 className={`text-3xl sm:text-4xl font-bold mt-12 mb-6 border-b pb-3 ${theme.headerText}`} {...props} />
  ),
  h2: (props) => (
    <h2 className={`text-2xl sm:text-3xl font-semibold mt-10 mb-4 tracking-wide ${theme.subHeaderText}`} {...props} />
  ),
  h3: (props) => (
    <h3 className="text-xl font-medium text-slate-100 mt-8 mb-3" {...props} />
  ),
  p: (props) => (
    <p className="text-slate-300 leading-relaxed my-5 text-base sm:text-lg font-normal" {...props} />
  ),
  ul: (props) => (
    <ul className="list-disc list-inside space-y-2.5 my-6 text-slate-300 pl-2" {...props} />
  ),
  ol: (props) => (
    <ol className="list-decimal list-inside space-y-2.5 my-6 text-slate-300 pl-2" {...props} />
  ),
  blockquote: (props) => (
    <blockquote className={`border-l-4 italic p-5 my-8 rounded-r-2xl shadow-inner ${theme.quote}`} {...props} />
  ),
  code: (props) => (
    <code className={`border px-2 py-0.5 rounded-md text-sm font-mono ${theme.codeInline}`} {...props} />
  ),
  pre: (props) => (
    <div className={`my-8 rounded-2xl border bg-slate-950 overflow-hidden shadow-2xl ${theme.codeBlockBorder}`}>
      <div className="flex items-center justify-between px-4 py-2.5 bg-black/80 border-b border-white/10 text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
        </div>
        <span className={`flex items-center gap-1 ${theme.accentText}`}>
          <Terminal className="w-3.5 h-3.5" /> code block
        </span>
      </div>
      <pre className="p-5 overflow-x-auto text-sm font-mono leading-relaxed" {...props} />
    </div>
  ),
  img: (props) => (
    <img className={`rounded-2xl border my-8 shadow-[0_0_35px_rgba(0,0,0,0.8)] mx-auto max-h-[550px] object-cover ${theme.codeBlockBorder}`} {...props} />
  ),
  a: (props) => (
    <a className={`${theme.accentText} hover:underline underline-offset-4 transition-colors font-medium`} {...props} />
  ),
});

export default async function BlogPostPage({ params }) {
  const resolvedParams = await params;
  const post = getBlogBySlug(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const primaryTag = post.frontmatter.tags?.[0]?.toLowerCase();
  const theme = tagGlowMap[primaryTag] || tagGlowMap.default;
  const mdxComponents = getMdxComponents(theme);

  return (
    <main className={`relative min-h-screen ${theme.bgGradient} text-slate-100 p-4 sm:p-8 md:p-12 overflow-x-hidden selection:bg-black selection:text-white transition-colors duration-700`}>
      {/* Viewport Screen Border Glow Frame */}
      <div className={`fixed inset-0 pointer-events-none border-2 sm:border-4 z-50 transition-colors duration-500 ${theme.border}`} />

      {/* Main Article Container */}
      <div className="max-w-5xl mx-auto relative z-10 pt-4 pb-20">
        {/* Back Button */}
        <header className="mb-8">
          <Link
            href="/blog"
            className={`inline-flex items-center gap-2.5 text-sm bg-black/80 border ${theme.border} px-5 py-2.5 rounded-full hover:bg-black/90 backdrop-blur-md transition-all ${theme.accentText}`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>[ Back to /blog ]</span>
          </Link>
        </header>

        {/* Article Glass Container Card */}
        <article className={`p-8 sm:p-14 rounded-3xl bg-black/80 border ${theme.border} backdrop-blur-2xl ${theme.shadow}`}>
          <header className="mb-10 border-b border-white/10 pb-8">
            <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-100 mb-6 leading-tight tracking-tight">
              {post.frontmatter.title}
            </h1>

            <div className="flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm">
              {/* Date Only (ReadTime Removed) */}
              <div className="flex items-center gap-4">
                <span className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full border ${theme.badge}`}>
                  <Calendar className="w-4 h-4" />
                  {post.frontmatter.date}
                </span>
              </div>

              {/* Tag Badges */}
              <div className="flex gap-2">
                {post.frontmatter.tags?.map((tag) => (
                  <span
                    key={tag}
                    className={`inline-flex items-center gap-1.5 text-xs px-3.5 py-1.5 rounded-full border ${theme.badge}`}
                  >
                    <Tag className="w-3.5 h-3.5" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </header>

          {/* Render Dynamic Themed MDX Content */}
          <div className="prose prose-invert max-w-none">
            <MDXRemote
              source={post.content}
              components={mdxComponents}
              options={{
                mdxOptions: {
                  remarkPlugins: [remarkGfm],
                  rehypePlugins: [rehypeHighlight],
                },
              }}
            />
          </div>
        </article>
      </div>
    </main>
  );
}