'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AdBanner from '@/components/AdBanner';
import { STARTER_TOOLS, CATEGORIES } from '@/config/tools';
import {
  Sheet,
  Presentation,
  FileText,
  Minimize2,
  Image as ImageIcon,
  Video,
  Crop,
  Scissors,
  Layers,
  FileImage,
  RotateCw,
  Film,
  VolumeX,
  Stamp,
  QrCode,
  Key,
  AlignLeft,
  Type,
  ArrowUpRight,
  Search,
  Upload,
  Grid2X2,
  Grid3X3,
  List,
  X,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ElementType> = {
  Sheet,
  Presentation,
  FileText,
  Minimize2,
  Image: ImageIcon,
  Video,
  Crop,
  Scissors,
  Layers,
  FileImage,
  RotateCw,
  Film,
  VolumeX,
  Stamp,
  QrCode,
  Key,
  AlignLeft,
  Type,
};

const CATEGORY_DOT: Record<string, string> = {
  pdf: 'bg-rose-600',
  compress: 'bg-emerald-600',
  edit: 'bg-blue-600',
  media: 'bg-amber-500',
  convert: 'bg-violet-600',
  productivity: 'bg-neutral-500',
};

const PORTAL_TARGETS = [
  {
    slug: 'compress-pdf-to-100kb',
    limit: '<= 100 KB',
    title: 'Compress PDF to 100KB',
    desc: 'Binary-search PDF scaler for exam and visa portals',
    tone: 'text-rose-700 bg-rose-50 dark:text-rose-300 dark:bg-rose-950/50',
  },
  {
    slug: 'compress-pdf-to-200kb',
    limit: '<= 200 KB',
    title: 'Compress PDF to 200KB',
    desc: 'Exact 200KB PDF targeter for scholarship and form uploads',
    tone: 'text-rose-700 bg-rose-50 dark:text-rose-300 dark:bg-rose-950/50',
  },
  {
    slug: 'resize-signature-to-20kb',
    limit: '<= 20 KB',
    title: 'Resize Signature to 20KB',
    desc: 'SSC, UPSC, and PAN signature photo compressor',
    tone: 'text-emerald-700 bg-emerald-50 dark:text-emerald-300 dark:bg-emerald-950/50',
  },
  {
    slug: 'compress-image-to-50kb',
    limit: '<= 50 KB',
    title: 'Compress Image to 50KB',
    desc: 'Passport and profile photo size reducer',
    tone: 'text-emerald-700 bg-emerald-50 dark:text-emerald-300 dark:bg-emerald-950/50',
  },
];

function getRecommendedSlugsForFile(fileName: string): { label: string; slugs: string[] } {
  const lower = fileName.toLowerCase();
  if (lower.endsWith('.pdf')) {
    return {
      label: 'PDF',
      slugs: ['compress-pdf-to-100kb', 'compress-pdf-to-200kb', 'pdf-to-excel', 'merge-pdf', 'split-pdf', 'pdf-to-word'],
    };
  }
  if (/\.(mp4|webm|mov|avi)$/.test(lower)) {
    return {
      label: 'Video',
      slugs: ['compress-video', 'crop-video', 'mute-video', 'video-to-gif', 'video-to-mp3'],
    };
  }
  if (/\.(heic|heif)$/.test(lower)) {
    return { label: 'HEIC', slugs: ['heic-to-jpg'] };
  }
  if (/\.(doc|docx)$/.test(lower)) {
    return { label: 'Word', slugs: ['word-to-pdf', 'word-counter'] };
  }
  if (/\.(jpg|jpeg|png|webp)$/.test(lower)) {
    return {
      label: 'Image',
      slugs: ['compress-image', 'compress-image-to-50kb', 'resize-signature-to-20kb', 'crop-photo', 'resize-image', 'image-to-pdf'],
    };
  }
  return {
    label: 'Text',
    slugs: ['word-counter', 'case-converter', 'qr-code-generator'],
  };
}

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
  const [droppedFileName, setDroppedFileName] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const heroFileInputRef = useRef<HTMLInputElement>(null);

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
        searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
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
    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      tool.title.toLowerCase().includes(q) ||
      tool.shortDesc.toLowerCase().includes(q) ||
      tool.slug.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const matchedRecommendation = droppedFileName ? getRecommendedSlugsForFile(droppedFileName) : null;
  const matchedTools = matchedRecommendation
    ? matchedRecommendation.slugs
        .map((s) => STARTER_TOOLS.find((t) => t.slug === s))
        .filter((t): t is NonNullable<typeof t> => Boolean(t))
    : [];

  const gridClass =
    mobileColumns === 3
      ? 'grid grid-cols-3 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4'
      : mobileColumns === 2
      ? 'grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4'
      : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4';

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f6] dark:bg-[#0c0c0e] text-[#121215] dark:text-neutral-100 font-sans">
      <Suspense fallback={null}>
        <SearchParamsWatcher onSelect={setSelectedCategory} />
      </Suspense>
      <Header
        activeCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onFocusSearch={focusSearch}
      />

      <AdBanner placement="top-leaderboard" />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 md:py-10 space-y-12">
        {/* Split Studio Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="font-mono text-xs font-medium text-rose-700 dark:text-rose-400">
              01 / Browser-native file studio
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 leading-[1.15]">
              Zero uploads. Pure speed. Your everyday file studio
            </h1>

            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-xl leading-relaxed">
              {STARTER_TOOLS.length} PDF, image, and video utilities executed locally in your browser. Files stay on your device with no queues, accounts, or watermarks.
            </p>

            {/* Universal Smart Dropzone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                const file = e.dataTransfer.files?.[0];
                if (file) setDroppedFileName(file.name);
              }}
              className={`rounded-xl bg-white dark:bg-[#141417] border-2 border-dashed p-4 sm:p-5 transition-colors ${
                isDragging
                  ? 'border-rose-600 bg-rose-50/40 dark:bg-rose-950/20'
                  : 'border-neutral-300 dark:border-neutral-700 hover:border-rose-500 dark:hover:border-rose-500'
              }`}
            >
              <input
                ref={heroFileInputRef}
                type="file"
                className="hidden"
                aria-label="Inspect file type for matching tools"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setDroppedFileName(file.name);
                }}
              />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 flex items-center justify-center shrink-0">
                    <Upload className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 truncate">
                      {droppedFileName ? `Selected: ${droppedFileName}` : 'Drop any PDF, image, or video'}
                    </p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      {droppedFileName
                        ? `Suggested ${matchedRecommendation?.label} tools below`
                        : 'Detects your file format and highlights matching tools'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {droppedFileName && (
                    <button
                      type="button"
                      onClick={() => setDroppedFileName(null)}
                      aria-label="Clear selected file"
                      className="p-2 rounded-lg text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 border border-neutral-200 dark:border-neutral-800 transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => heroFileInputRef.current?.click()}
                    className="px-4 py-2 rounded-lg text-sm font-medium bg-rose-600 hover:bg-rose-700 text-white transition-colors cursor-pointer"
                  >
                    Choose file
                  </button>
                </div>
              </div>

              {matchedTools.length > 0 && (
                <div className="mt-4 pt-3 border-t border-neutral-200/80 dark:border-neutral-800 flex flex-wrap gap-2">
                  {matchedTools.map((mt) => (
                    <Link
                      key={mt.slug}
                      href={`/${mt.slug}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 hover:bg-rose-600 hover:text-white transition-colors"
                    >
                      <span>{mt.title}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Proof Moment: Local Engine Telemetry */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white dark:bg-[#141417] border border-neutral-200/90 dark:border-neutral-800 p-6 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                  Local engine guarantee
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-600" />
                  Client-side only
                </span>
              </div>

              <div>
                <p className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 tabular-nums">
                  0 KB uploaded to cloud
                </p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                  WebAssembly, Canvas, and WebCodecs processing inside this tab
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-lg bg-[#faf9f6] dark:bg-[#0c0c0e] border border-neutral-200/80 dark:border-neutral-800 p-3">
                  <p className="font-mono text-lg font-semibold text-rose-600 dark:text-rose-400 tabular-nums">
                    {STARTER_TOOLS.length}
                  </p>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-0.5">Browser tools</p>
                </div>
                <div className="rounded-lg bg-[#faf9f6] dark:bg-[#0c0c0e] border border-neutral-200/80 dark:border-neutral-800 p-3">
                  <p className="font-mono text-lg font-semibold text-neutral-900 dark:text-neutral-100 tabular-nums">
                    0s
                  </p>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-0.5">Upload wait</p>
                </div>
                <div className="rounded-lg bg-[#faf9f6] dark:bg-[#0c0c0e] border border-neutral-200/80 dark:border-neutral-800 p-3">
                  <p className="font-mono text-lg font-semibold text-neutral-900 dark:text-neutral-100 tabular-nums">
                    0
                  </p>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-0.5">Watermarks</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Exact Portal Targets */}
        <section aria-labelledby="portal-targets-heading" className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 id="portal-targets-heading" className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
              Exact-limit portal targets
            </h2>
            <span className="font-mono text-xs text-neutral-500 dark:text-neutral-500 tabular-nums">
              4 precision presets
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PORTAL_TARGETS.map((pt) => (
              <Link
                key={pt.slug}
                href={`/${pt.slug}`}
                className="group rounded-xl bg-white dark:bg-[#141417] border border-neutral-200/90 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 p-5 flex flex-col justify-between gap-3 transition-colors"
              >
                <div className="space-y-2.5">
                  <span className={`inline-block font-mono text-xs font-medium px-2 py-0.5 rounded tabular-nums ${pt.tone}`}>
                    {pt.limit}
                  </span>
                  <h3 className="text-base font-medium text-neutral-900 dark:text-neutral-100 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                    {pt.title}
                  </h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                    {pt.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Complete Tool Directory */}
        <section id="tools-catalog" className="space-y-6 scroll-mt-20">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-neutral-200/80 dark:border-neutral-800">
            <div className="flex flex-wrap items-center gap-1.5">
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    aria-label={`Filter tools by ${cat.label}`}
                    aria-pressed={isActive}
                    className={`h-9 px-3.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                        : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-200/60 dark:hover:bg-neutral-800/60'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.5} />
                <input
                  ref={searchInputRef}
                  type="text"
                  aria-label="Search all online tools"
                  placeholder="Search tools"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-9 pl-9 pr-3 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141417] text-sm placeholder:text-neutral-400 text-neutral-900 dark:text-neutral-100 focus:outline-none focus:border-rose-600 transition-colors"
                />
              </div>

              {/* Mobile Column Switcher */}
              <div className="flex sm:hidden items-center bg-white dark:bg-[#141417] p-0.5 rounded-lg border border-neutral-200 dark:border-neutral-800">
                <button
                  type="button"
                  onClick={() => handleSetMobileCols(2)}
                  aria-label="2 Columns Layout"
                  className={`p-1.5 rounded-md ${mobileColumns === 2 ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white' : 'text-neutral-400'}`}
                >
                  <Grid2X2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => handleSetMobileCols(3)}
                  aria-label="3 Columns Layout"
                  className={`p-1.5 rounded-md ${mobileColumns === 3 ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white' : 'text-neutral-400'}`}
                >
                  <Grid3X3 className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => handleSetMobileCols(1)}
                  aria-label="1 Column Layout"
                  className={`p-1.5 rounded-md ${mobileColumns === 1 ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white' : 'text-neutral-400'}`}
                >
                  <List className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>

          <div className={gridClass}>
            {filteredTools.map((tool) => {
              const IconComponent = ICON_MAP[tool.icon] || FileText;
              const dotClass = CATEGORY_DOT[tool.category] || 'bg-neutral-500';
              return (
                <Link
                  key={tool.id}
                  href={`/${tool.slug}`}
                  className={`group rounded-xl bg-white dark:bg-[#141417] border border-neutral-200/90 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors flex flex-col justify-between ${
                    mobileColumns === 3 ? 'p-3' : 'p-5'
                  }`}
                >
                  <div className="space-y-3">
                    <div className={`flex items-center justify-between ${mobileColumns === 3 ? 'justify-center sm:justify-between' : ''}`}>
                      <div className="flex items-center gap-2">
                        <IconComponent className="w-4 h-4 text-neutral-600 dark:text-neutral-300 shrink-0" strokeWidth={1.5} />
                        <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} />
                      </div>
                      <ArrowUpRight className="hidden sm:block w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-neutral-100 transition-colors" strokeWidth={1.5} />
                    </div>

                    <div>
                      <h3
                        className={`font-medium text-neutral-900 dark:text-neutral-100 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors ${
                          mobileColumns === 3
                            ? 'text-xs sm:text-sm text-center sm:text-left line-clamp-2'
                            : 'text-sm sm:text-base line-clamp-1 mb-1'
                        }`}
                      >
                        {tool.title}
                      </h3>
                      <p
                        className={`text-neutral-500 dark:text-neutral-400 leading-relaxed ${
                          mobileColumns === 3 ? 'hidden sm:block text-xs line-clamp-2' : 'text-xs line-clamp-2'
                        }`}
                      >
                        {tool.shortDesc}
                      </p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {filteredTools.length === 0 && (
            <div className="py-12 text-center border border-dashed border-neutral-300 dark:border-neutral-800 rounded-xl">
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                No tools matched "{searchQuery}".
              </p>
            </div>
          )}
        </section>

        {/* Comparison & Architecture Guide */}
        <section className="pt-8 border-t border-neutral-200/80 dark:border-neutral-800 space-y-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
              iLoveTools vs. cloud file converters
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Cloud converters upload your documents to remote servers and gate bulk jobs behind accounts. iLoveTools runs every conversion locally in your browser using WebAssembly, WebCodecs, and Canvas engines.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-[#141417]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-[#faf9f6] dark:bg-[#0c0c0e]">
                  <th className="py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">Feature</th>
                  <th className="py-3 px-4 font-medium text-rose-600 dark:text-rose-400">iLoveTools.org</th>
                  <th className="py-3 px-4 font-medium text-neutral-500 dark:text-neutral-400">Cloud converters</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200/70 dark:divide-neutral-800/70 text-neutral-600 dark:text-neutral-300">
                <tr>
                  <td className="py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">File privacy</td>
                  <td className="py-3 px-4">Local in-browser processing (0 server uploads)</td>
                  <td className="py-3 px-4">Uploaded and stored temporarily on remote servers</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">Daily limits</td>
                  <td className="py-3 px-4">Unlimited free conversions</td>
                  <td className="py-3 px-4">Quota caps and paid upgrade prompts</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">Video and audio</td>
                  <td className="py-3 px-4">Includes Video Compressor, Crop Video, GIF, and Audio tools</td>
                  <td className="py-3 px-4">Mostly PDF-only</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">Upload wait</td>
                  <td className="py-3 px-4">Instant local file read</td>
                  <td className="py-3 px-4">Depends on upload bandwidth and server queue</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-white dark:bg-[#141417] border border-neutral-200/90 dark:border-neutral-800">
              <h3 className="font-medium text-neutral-900 dark:text-neutral-100 mb-1.5">
                Are confidential PDFs and videos safe?
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Yes. All {STARTER_TOOLS.length} tools execute locally on your device. Neither your source files nor your downloads touch an external server.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-white dark:bg-[#141417] border border-neutral-200/90 dark:border-neutral-800">
              <h3 className="font-medium text-neutral-900 dark:text-neutral-100 mb-1.5">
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
