'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { Moon, Sun, Search } from 'lucide-react';
import { CATEGORIES } from '@/config/tools';
import BrandLogo from './BrandLogo';

interface HeaderProps {
  activeCategory?: string;
  onSelectCategory?: (id: string) => void;
  onFocusSearch?: () => void;
}

export default function Header({ activeCategory = 'all', onSelectCategory, onFocusSearch }: HeaderProps) {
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

  const handleCategoryClick = (categoryId: string) => {
    if (pathname === '/') {
      if (onSelectCategory) onSelectCategory(categoryId);
      setTimeout(() => {
        const el = document.getElementById('tools-catalog');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    } else {
      router.push(`/?category=${categoryId}#tools-catalog`);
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
    <header className="sticky top-0 z-50 w-full bg-[#faf9f6]/90 dark:bg-[#0c0c0e]/90 backdrop-blur-md border-b border-neutral-200/80 dark:border-neutral-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="shrink-0 flex items-center transition-opacity hover:opacity-90"
          aria-label="iLoveTools Homepage"
        >
          <BrandLogo size="md" />
        </Link>

        <nav className="hidden md:flex items-center gap-1" aria-label="Tool Categories">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryClick(cat.id)}
                aria-label={`View ${cat.label}`}
                aria-pressed={isActive}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-neutral-200/70 text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-900'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSearchShortcut}
            aria-label="Search tools"
            className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs text-neutral-500 dark:text-neutral-400 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Search</span>
            <kbd className="font-mono text-[11px] text-neutral-400 dark:text-neutral-500 pl-1">⌘K</kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-neutral-700 dark:text-neutral-300 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors cursor-pointer"
          >
            {isDark ? <Sun className="w-3.5 h-3.5" strokeWidth={1.5} /> : <Moon className="w-3.5 h-3.5" strokeWidth={1.5} />}
            <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
