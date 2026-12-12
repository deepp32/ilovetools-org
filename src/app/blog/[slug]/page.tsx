import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Link from 'next/link';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamic = 'force-static';
export const dynamicParams = true;
export const revalidate = 86400;

export async function generateStaticParams() {
  const dir = path.join(process.cwd(), 'content/blog');
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir);
  return files.map((file) => ({
    slug: file.replace(/\.mdx?$/, ''),
  }));
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const filePath = path.join(process.cwd(), 'content/blog', `${slug}.md`);
  if (!fs.existsSync(filePath)) {
    return { title: 'Post Not Found — iLoveTools' };
  }

  const fileContent = fs.readFileSync(filePath, 'utf-8');
  const { data } = matter(fileContent);

  return {
    title: `${data.title} — iLoveTools Blog`,
    description: data.description,
    openGraph: {
      title: data.title,
      description: data.description,
      url: `https://www.ilovetools.org/blog/${slug}`,
      type: 'article',
      siteName: 'iLoveTools',
    },
    alternates: {
      canonical: `/blog/${slug}`,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const filePath = path.join(process.cwd(), 'content/blog', `${slug}.md`);
  if (!fs.existsSync(filePath)) {
    notFound();
  }

  const fileContent = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = matter(fileContent);
  const htmlContent = marked.parse(content);

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 dark:bg-[#0a0a0b] text-neutral-900 dark:text-neutral-100 font-sans">
      <Header />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-12">
        <article className="prose dark:prose-invert max-w-none">
          <div className="mb-8">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/60">
              Growth Guide &amp; SEO Article
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mt-4 mb-3">
              {data.title}
            </h1>
            <p className="text-neutral-500 text-sm">Published on {data.date}</p>
          </div>

          <div
            className="mt-6 space-y-4 leading-relaxed text-neutral-700 dark:text-neutral-300 [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:mt-8 [&>h2]:mb-3 [&>h3]:text-xl [&>h3]:font-semibold [&>h3]:mt-6 [&>h3]:mb-2 [&>ul]:list-disc [&>ul]:pl-6 [&>ol]:list-decimal [&>ol]:pl-6 [&>a]:text-rose-600 [&>a]:dark:text-rose-400 [&>a]:underline"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />

          {data.toolSlug && (
            <div className="mt-12 p-6 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-1">
                  Ready to compress your file now?
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  Try our secure, 100% private free tool with zero server uploads.
                </p>
              </div>
              <Link
                href={`/${data.toolSlug}`}
                className="px-5 py-2.5 rounded-xl bg-rose-600 text-white font-semibold hover:bg-rose-700 transition-colors shrink-0 shadow-xs"
              >
                Open Tool Now →
              </Link>
            </div>
          )}
        </article>
      </main>

      <Footer />
    </div>
  );
}
