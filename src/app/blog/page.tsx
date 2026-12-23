import React from 'react';
import Link from 'next/link';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Guides & Blog — iLoveTools File Conversion, PDF & Privacy Tips',
  description: 'Step-by-step tutorials, file optimization guides, and privacy-first workflows for PDFs, images, videos, and documents on iLoveTools.',
  alternates: {
    canonical: '/blog',
  },
};

export default function BlogIndexPage() {
  const dir = path.join(process.cwd(), 'content/blog');
  const files = fs.readdirSync(dir);

  const posts = files
    .filter((file) => file.endsWith('.md') || file.endsWith('.mdx'))
    .map((file) => {
      const filePath = path.join(dir, file);
      const content = fs.readFileSync(filePath, 'utf-8');
      const { data } = matter(content);
      return {
        slug: file.replace(/\.mdx?$/, ''),
        title: data.title,
        description: data.description,
        date: data.date,
      };
    })
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5fa] dark:bg-[#0c0c0e] text-neutral-900 dark:text-neutral-100 font-sans">
      <Header />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-12 sm:py-16">
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-3">
            Guides &amp; Tutorials
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 text-base max-w-2xl">
            Practical, step-by-step guides for compressing PDFs, resizing exam photos, converting Apple HEIC images, and keeping sensitive files 100% private in your browser.
          </p>
        </div>
        <div className="grid gap-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-black dark:hover:border-white transition-all shadow-sm hover:shadow-md"
            >
              <h2 className="text-xl font-bold mb-2">{post.title}</h2>
              <p className="text-neutral-600 dark:text-neutral-400 mb-4">{post.description}</p>
              <span className="text-sm text-neutral-500 font-medium">Published on {post.date}</span>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
