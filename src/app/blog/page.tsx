import React from 'react';
import Link from 'next/link';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Blog — iLoveTools Growth Guides & SEO Tips',
  description: 'Explore growth guides, SEO tips, and tutorials for iLoveTools.',
};

export default function BlogIndexPage() {
  const dir = path.join(process.cwd(), 'content/blog');
  const files = fs.readdirSync(dir);

  const posts = files.map((file) => {
    const filePath = path.join(dir, file);
    const content = fs.readFileSync(filePath, 'utf-8');
    const { data } = matter(content);
    return {
      slug: file.replace(/\.mdx?$/, ''),
      title: data.title,
      description: data.description,
      date: data.date,
    };
  });

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 dark:bg-[#0a0a0b] text-neutral-900 dark:text-neutral-100 font-sans">
      <Header />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-16">
        <h1 className="text-4xl font-extrabold tracking-tight mb-8">Blog</h1>
        <div className="grid gap-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-rose-300 dark:hover:border-rose-700 transition-all shadow-sm hover:shadow-md"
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
