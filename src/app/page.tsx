'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AdBanner from '@/components/AdBanner';
import { STARTER_TOOLS, CATEGORIES } from '@/config/tools';
import { TOPIC_CLUSTERS } from '@/config/clusters';
import {
  TOOL_ICON_MAP,
  PORTAL_SLUGS,
  getToolIconTheme,
  getClusterIconTheme,
} from '@/config/toolIcons';
import {
  Search,
  Grid2X2,
  Grid3X3,
  List,
  ArrowRight,
  FileText,
} from 'lucide-react';

function SearchParamsWatcher({ onSelect }: { onSelect: (cat: string) => void }) {
  const searchParams = useSearchParams();
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) {
      onSelect(cat);
      setTimeout(() => {
        const el = document.getElementById('tools-catalog');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    }
  }, [searchParams, onSelect]);
  return null;
}

function HomeContent() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [mobileColumns, setMobileColumns] = useState<2 | 3 | 1>(2);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('omnitools_mobile_cols');
      if (saved === '1' || saved === '2' || saved === '3') {
        setMobileColumns(parseInt(saved, 10) as 2 | 3 | 1);
      }
    } catch {
      // ignore storage error
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSetMobileCols = (cols: 2 | 3 | 1) => {
    setMobileColumns(cols);
    try {
      localStorage.setItem('omnitools_mobile_cols', String(cols));
    } catch {
      // ignore storage error
    }
  };

  const focusSearch = () => {
    searchInputRef.current?.focus();
    searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const filteredTools = STARTER_TOOLS.filter((tool) => {
    const matchesCategory =
      selectedCategory === 'all'
        ? true
        : selectedCategory === 'portal'
        ? PORTAL_SLUGS.has(tool.slug)
        : tool.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      tool.title.toLowerCase().includes(q) ||
      tool.shortDesc.toLowerCase().includes(q) ||
      tool.slug.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const gridClass =
    mobileColumns === 3
      ? 'grid grid-cols-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4'
      : mobileColumns === 2
      ? 'grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4'
      : 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4';

  const filterTabs = [
    { id: 'all', label: 'All' },
    { id: 'portal', label: 'Portal Limits (KB)' },
    ...CATEGORIES.filter((c) => c.id !== 'all'),
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5fa] dark:bg-[#0c0c0e] text-[#16161a] dark:text-neutral-100 font-sans">
      <Suspense fallback={null}>
        <SearchParamsWatcher onSelect={setSelectedCategory} />
      </Suspense>
      <Header
        activeCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onFocusSearch={focusSearch}
      />

      <AdBanner placement="top-leaderboard" />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-7 pb-14">
        {/* Compact High-Conversion Centered Hero */}
        <section className="text-center max-w-3xl mx-auto mb-6">
          <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight mb-2.5">
            Every tool you need for PDFs, images, and video in one place
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
            {STARTER_TOOLS.length} browser-native utilities. 100% free, zero server uploads, zero watermarks, and instant results.
          </p>
        </section>

        {/* Single-Row Category Pills + Inline Search */}
        <section id="tools-catalog" className="scroll-mt-20 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-1.5">
              {filterTabs.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    aria-label={`Filter tools by ${cat.label}`}
                    aria-pressed={isActive}
                    className={`h-8 px-3.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-rose-600 text-white'
                        : 'bg-white dark:bg-[#141418] text-neutral-700 dark:text-neutral-300 border border-neutral-200/90 dark:border-neutral-800 hover:border-rose-300 dark:hover:border-rose-700 hover:text-rose-600 dark:hover:text-rose-400'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 justify-center lg:justify-end">
              <div className="relative w-full sm:w-60">
                <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.75} />
                <input
                  ref={searchInputRef}
                  type="text"
                  aria-label="Search all online tools"
                  placeholder="Search 35 tools..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-8 pl-8 pr-3 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141418] text-xs sm:text-sm placeholder:text-neutral-400 text-neutral-900 dark:text-neutral-100 focus:outline-none focus:border-rose-600 transition-colors"
                />
              </div>

              <div className="flex sm:hidden items-center bg-white dark:bg-[#141418] p-0.5 rounded-lg border border-neutral-200 dark:border-neutral-800 shrink-0">
                <button
                  type="button"
                  onClick={() => handleSetMobileCols(2)}
                  aria-label="2 Columns Layout"
                  className={`p-1.5 rounded-md ${mobileColumns === 2 ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white' : 'text-neutral-400'}`}
                >
                  <Grid2X2 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSetMobileCols(3)}
                  aria-label="3 Columns Layout"
                  className={`p-1.5 rounded-md ${mobileColumns === 3 ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white' : 'text-neutral-400'}`}
                >
                  <Grid3X3 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSetMobileCols(1)}
                  aria-label="1 Column Layout"
                  className={`p-1.5 rounded-md ${mobileColumns === 1 ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white' : 'text-neutral-400'}`}
                >
                  <List className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* 5-Column High-Density Color-Coded Tool Grid */}
          <div className={gridClass}>
            {filteredTools.map((tool) => {
              const IconComponent = TOOL_ICON_MAP[tool.icon] || FileText;
              const badgeColor = getToolIconTheme(tool.slug, tool.category);
              const isPortal = PORTAL_SLUGS.has(tool.slug);
              return (
                <Link
                  key={tool.id}
                  href={`/${tool.slug}`}
                  className={`group rounded-xl bg-white dark:bg-[#141418] border border-neutral-200/80 dark:border-neutral-800 hover:border-rose-300 dark:hover:border-rose-800 hover:shadow-sm transition-colors flex flex-col justify-between ${
                    mobileColumns === 3 ? 'p-3' : 'p-5'
                  }`}
                >
                  <div>
                    <div className={`flex items-center justify-between mb-3.5 ${mobileColumns === 3 ? 'justify-center sm:justify-between' : ''}`}>
                      <div className={`w-10 h-10 rounded-lg ${badgeColor} flex items-center justify-center shrink-0`}>
                        <IconComponent className="w-5 h-5" strokeWidth={1.75} />
                      </div>
                      {isPortal && mobileColumns !== 3 && (
                        <span className="font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                          PORTAL
                        </span>
                      )}
                    </div>

                    <h2
                      className={`font-semibold text-neutral-900 dark:text-neutral-100 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors ${
                        mobileColumns === 3
                          ? 'text-xs sm:text-sm text-center sm:text-left line-clamp-2'
                          : 'text-[15px] leading-snug mb-1.5'
                      }`}
                    >
                      {tool.title}
                    </h2>
                    <p
                      className={`text-neutral-500 dark:text-neutral-400 leading-relaxed ${
                        mobileColumns === 3 ? 'hidden sm:block text-xs line-clamp-2' : 'text-xs line-clamp-3'
                      }`}
                    >
                      {tool.shortDesc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>

          {filteredTools.length === 0 && (
            <div className="py-12 text-center border border-dashed border-neutral-300 dark:border-neutral-800 rounded-xl bg-white dark:bg-[#141418]">
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                No tools matched &quot;{searchQuery}&quot;.
              </p>
            </div>
          )}
        </section>

        {/* Topic Cluster Hubs Section */}
        <section className="mt-12 pt-10 border-t border-neutral-200/80 dark:border-neutral-800">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                Explore by Tool Hub
              </h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                Browse curated tool collections, format cheat sheets, and step-by-step guides by workflow.
              </p>
            </div>
            <Link
              href="/blog"
              className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline inline-flex items-center gap-1 shrink-0"
            >
              Guides &amp; Tutorials
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TOPIC_CLUSTERS.map((cluster) => {
              const { Icon, badgeColor } = getClusterIconTheme(cluster.slug);
              return (
                <Link
                  key={cluster.slug}
                  href={`/${cluster.slug}`}
                  className="group p-5 rounded-xl bg-white dark:bg-[#141418] border border-neutral-200/90 dark:border-neutral-800 hover:border-rose-300 dark:hover:border-rose-500/50 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-md flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3.5">
                      <div className={`w-10 h-10 rounded-lg ${badgeColor} flex items-center justify-center shrink-0`}>
                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                      </div>
                      <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300">
                        {cluster.toolSlugs.length} TOOLS
                      </span>
                    </div>
                    <h3 className="font-semibold text-[15px] text-neutral-900 dark:text-neutral-100 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors mb-1.5">
                      {cluster.name}
                    </h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                      {cluster.heroSummary}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs font-semibold text-neutral-700 dark:text-neutral-300 group-hover:text-rose-600 dark:group-hover:text-rose-400">
                    <span>Open {cluster.name} Hub</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Below-the-Fold Comparison & FAQ */}
        <section className="mt-14 pt-10 border-t border-neutral-200/80 dark:border-neutral-800 space-y-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
              iLoveTools vs. Cloud File Converters
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Cloud converters upload your documents to remote servers and gate tasks behind accounts. iLoveTools runs all {STARTER_TOOLS.length} utilities locally in your browser using WebAssembly, WebCodecs, and Canvas.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-[#141418]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-[#f5f5fa] dark:bg-[#0c0c0e]">
                  <th className="py-3 px-4 font-semibold text-neutral-900 dark:text-neutral-100">Feature</th>
                  <th className="py-3 px-4 font-semibold text-rose-600 dark:text-rose-400">iLoveTools.org</th>
                  <th className="py-3 px-4 font-semibold text-neutral-500 dark:text-neutral-400">Cloud converters</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200/70 dark:divide-neutral-800/70 text-neutral-600 dark:text-neutral-300">
                <tr>
                  <td className="py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">File privacy</td>
                  <td className="py-3 px-4">100% local in-browser processing (0 server uploads)</td>
                  <td className="py-3 px-4">Uploaded and stored temporarily on remote servers</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">Daily limits</td>
                  <td className="py-3 px-4">Unlimited free conversions</td>
                  <td className="py-3 px-4">Quota caps and paid upgrade prompts</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">Video &amp; exact KB portals</td>
                  <td className="py-3 px-4">Includes Video Crop/Compress + 20KB/50KB/100KB/200KB limiters</td>
                  <td className="py-3 px-4">Mostly PDF-only, no exact KB portal presets</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-white dark:bg-[#141418] border border-neutral-200/90 dark:border-neutral-800">
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-1.5">
                Are confidential PDFs and videos safe?
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Yes. All {STARTER_TOOLS.length} tools execute locally on your device. Neither your source files nor your downloads touch an external server.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-white dark:bg-[#141418] border border-neutral-200/90 dark:border-neutral-800">
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-1.5">
                Which browsers and devices are supported?
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                iLoveTools works in modern Chrome, Edge, Safari, and Firefox across desktop and mobile with no installation required.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <AdBanner placement="sticky-footer" />
    </div>
  );
}

export default function HomePage() {
  return <HomeContent />;
}
