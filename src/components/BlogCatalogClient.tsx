'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, ArrowRight, Clock, Sparkles, ShieldCheck, BookOpen } from 'lucide-react';

export interface BlogPostSummary {
  slug: string;
  title: string;
  description: string;
  date: string;
  toolSlug?: string;
  category: 'PDF & Docs' | 'Images & Photos' | 'Video & Audio' | 'Privacy & Security';
  readMinutes: number;
}

interface BlogCatalogClientProps {
  posts: BlogPostSummary[];
}

const CATEGORIES = [
  'All Guides',
  'PDF & Docs',
  'Images & Photos',
  'Video & Audio',
  'Privacy & Security',
] as const;

export default function BlogCatalogClient({ posts }: BlogCatalogClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All Guides');
  const [query, setQuery] = useState('');

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCat = selectedCategory === 'All Guides' || post.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [posts, selectedCategory, query]);

  const featuredPost = filteredPosts[0];
  const remainingPosts = filteredPosts.slice(1);

  return (
    <div className="space-y-8">
      {/* Search + Category Pills */}
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What are you trying to fix? (e.g. 50KB photo, HEIC, Discord video, PDF to Excel...)"
            aria-label="Search guides and tutorials"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#E5322D]/30 focus:border-[#E5322D]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#E5322D] text-white shadow-xs'
                    : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty State */}
      {filteredPosts.length === 0 && (
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 rounded-2xl p-10 text-center space-y-3">
          <BookOpen className="w-8 h-8 text-neutral-400 mx-auto" />
          <h2 className="text-lg font-bold text-neutral-900 dark:text-white">
            No matching guides found
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-md mx-auto">
            Try clearing your search or jump straight to all 35 free tools on the homepage.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('All Guides');
            }}
            className="px-4 py-2 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-semibold cursor-pointer"
          >
            Show All Guides
          </button>
        </div>
      )}

      {/* Featured Guide */}
      {featuredPost && (
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 rounded-2xl p-6 sm:p-8 shadow-xs hover:border-[#E5322D]/40 transition-all">
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#E5322D]/10 text-[#E5322D]">
              <Sparkles className="w-3.5 h-3.5" />
              Featured Guide
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300">
              {featuredPost.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-neutral-500">
              <Clock className="w-3.5 h-3.5" />
              {featuredPost.readMinutes} min read
            </span>
          </div>

          <Link href={`/blog/${featuredPost.slug}`} className="group block">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-white group-hover:text-[#E5322D] transition-colors mb-3">
              {featuredPost.title}
            </h2>
          </Link>
          <p className="text-neutral-600 dark:text-neutral-300 text-sm sm:text-base leading-relaxed mb-6 max-w-2xl">
            {featuredPost.description}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E5322D] hover:bg-[#c92823] text-white text-sm font-semibold transition-colors"
            >
              Read Full Guide
              <ArrowRight className="w-4 h-4" />
            </Link>
            {featuredPost.toolSlug && (
              <Link
                href={`/${featuredPost.toolSlug}`}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-900 dark:text-white text-sm font-semibold transition-colors"
              >
                Open Matching Tool
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Remaining Guides Grid */}
      {remainingPosts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {remainingPosts.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 hover:border-[#E5322D]/40 transition-all shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-neutral-500">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readMinutes} min read
                  </span>
                </div>

                <Link href={`/blog/${post.slug}`} className="group block">
                  <h2 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white group-hover:text-[#E5322D] transition-colors mb-2 leading-snug">
                    {post.title}
                  </h2>
                </Link>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-5">
                  {post.description}
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between gap-3 text-xs font-semibold">
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-neutral-900 dark:text-white hover:text-[#E5322D] inline-flex items-center gap-1 transition-colors"
                >
                  Read guide
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                {post.toolSlug ? (
                  <Link
                    href={`/${post.toolSlug}`}
                    className="text-[#E5322D] hover:underline"
                  >
                    Try tool →
                  </Link>
                ) : (
                  <span className="text-neutral-400 font-normal">{post.date}</span>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Conversational Bottom Conversion Strip */}
      <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5322D]">
            <ShieldCheck className="w-4 h-4" />
            100% Private Browser Processing
          </div>
          <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
            Just want to get your file converted right now?
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Jump straight into any of our 35 free PDF, image, video, and document tools — no signup, no watermarks.
          </p>
        </div>
        <Link
          href="/"
          className="px-5 py-2.5 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-sm font-semibold hover:opacity-90 transition-opacity shrink-0"
        >
          Browse All 35 Tools →
        </Link>
      </div>
    </div>
  );
}
