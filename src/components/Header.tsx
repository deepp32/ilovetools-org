'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { Moon, Sun, Search } from 'lucide-react';
import BrandLogo from './BrandLogo';

interface HeaderProps {
  activeCategory?: string;
  onSelectCategory?: (id: string) => void;
  onFocusSearch?: () => void;
}

const TOP_NAV_TOOLS = [
  { label: 'MERGE PDF', href: '/merge-pdf' },
  { label: 'COMPRESS PDF', href: '/compress-pdf' },
  { label: 'PDF TO EXCEL', href: '/pdf-to-excel' },
  { label: 'COMPRESS IMAGE', href: '/compress-image' },
  { label: 'CROP VIDEO', href: '/crop-video' },
];

export default function Header({ onSelectCategory, onFocusSearch }: HeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('ilovetools_theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const dark = saved ? saved === 'dark' : prefersDark;
      setIsDark(dark);
      document.documentElement.classList.toggle('dark', dark);
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('ilovetools_theme', next ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  };

  const handleAllToolsClick = () => {
    if (pathname === '/') {
      if (onSelectCategory) onSelectCategory('all');
      setTimeout(() => {
        const el = document.getElementById('tools-catalog');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    } else {
      router.push('/#tools-catalog');
    }
  };

  const handleSearchShortcut = () => {
    if (pathname === '/' && onFocusSearch) {
      onFocusSearch();
    } else {
      router.push('/#tools-catalog');
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 dark:bg-[#111114]/95 backdrop-blur-md border-b border-neutral-200/80 dark:border-neutral-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-6 min-w-0">
          <Link
            href="/"
            className="shrink-0 flex items-center transition-opacity hover:opacity-90"
            aria-label="iLoveTools Homepage"
          >
            <BrandLogo size="md" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Tools">
            {TOP_NAV_TOOLS.map((item) => {
              const isCurrent = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-colors ${
                    isCurrent
                      ? 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40'
                      : 'text-neutral-700 dark:text-neutral-300 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-neutral-100 dark:hover:bg-neutral-800/60'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={handleAllToolsClick}
              className="whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide text-neutral-700 dark:text-neutral-300 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-neutral-100 dark:hover:bg-neutral-800/60 transition-colors cursor-pointer"
            >
              ALL TOOLS ▾
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleSearchShortcut}
            aria-label="Search tools"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs text-neutral-600 dark:text-neutral-300 bg-[#f5f5fa] dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Search className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden sm:inline font-mono text-[11px] text-neutral-400 dark:text-neutral-500">⌘K</kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-neutral-700 dark:text-neutral-300 bg-[#f5f5fa] dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            {isDark ? <Sun className="w-3.5 h-3.5" strokeWidth={1.75} /> : <Moon className="w-3.5 h-3.5" strokeWidth={1.75} />}
            <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
