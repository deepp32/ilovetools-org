import React from 'react';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BlogCatalogClient, { BlogPostSummary } from '@/components/BlogCatalogClient';

export const metadata = {
  title: 'Guides & Tutorials — Simple File Fixes, PDF Tips & Privacy | iLoveTools',
  description:
    'Plain-English guides to compressing PDFs for visas, resizing 50KB exam photos, converting iPhone HEIC images, shrinking Discord videos, and keeping files private.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Guides & Tutorials — iLoveTools',
    description:
      'Step-by-step, jargon-free guides for PDFs, photos, videos, and privacy-first browser tools.',
    url: 'https://www.ilovetools.org/blog',
    type: 'website',
    siteName: 'iLoveTools',
  },
};

function inferCategory(slug: string, title: string): BlogPostSummary['category'] {
  const text = `${slug} ${title}`.toLowerCase();
  if (text.includes('privacy') || text.includes('browser-based') || text.includes('password') || text.includes('qr')) {
    return 'Privacy & Security';
  }
  if (text.includes('video') || text.includes('whatsapp') || text.includes('discord')) {
    return 'Video & Audio';
  }
  if (text.includes('image') || text.includes('heic') || text.includes('signature') || text.includes('photo')) {
    return 'Images & Photos';
  }
  return 'PDF & Docs';
}

export default function BlogIndexPage() {
  const dir = path.join(process.cwd(), 'content/blog');
  const files = fs.readdirSync(dir);

  const posts: BlogPostSummary[] = files
    .filter((file) => file.endsWith('.md') || file.endsWith('.mdx'))
    .map((file) => {
      const filePath = path.join(dir, file);
      const raw = fs.readFileSync(filePath, 'utf-8');
      const { data, content } = matter(raw);
      const slug = file.replace(/\.mdx?$/, '');
      const words = content.trim().split(/\s+/).length;
      const readMinutes = Math.max(2, Math.ceil(words / 200));

      return {
        slug,
        title: data.title || slug,
        description: data.description || '',
        date: data.date || '',
        toolSlug: data.toolSlug || undefined,
        category: inferCategory(slug, data.title || ''),
        readMinutes,
      };
    })
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5fa] dark:bg-[#0c0c0e] text-neutral-900 dark:text-neutral-100 font-sans">
      <Header />
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-10 sm:py-14">
        <div className="mb-8 sm:mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#E5322D] mb-2">
            iLoveTools Guides &amp; Blog
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white mb-3">
            Simple Guides for Everyday File Headaches
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 text-base max-w-2xl leading-relaxed">
            No tech jargon or filler. Pick what you are trying to fix below — from shrinking a passport photo under 50KB to converting iPhone HEIC files or merging visa PDFs safely in your browser.
          </p>
        </div>

        <BlogCatalogClient posts={posts} />
      </main>
      <Footer />
    </div>
  );
}
