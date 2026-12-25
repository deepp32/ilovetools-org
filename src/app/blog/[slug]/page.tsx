import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Link from 'next/link';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';
import { ArrowRight, Clock, ShieldCheck, ChevronRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { STARTER_TOOLS } from '@/config/tools';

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
  return files
    .filter((file) => file.endsWith('.md') || file.endsWith('.mdx'))
    .map((file) => ({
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
    title: `${data.title} — iLoveTools Guides`,
    description: data.description,
    openGraph: {
      title: data.title,
      description: data.description,
      url: `https://www.ilovetools.org/blog/${slug}`,
      type: 'article',
      siteName: 'iLoveTools',
      publishedTime: data.date,
    },
    twitter: {
      card: 'summary_large_image',
      title: data.title,
      description: data.description,
    },
    alternates: {
      canonical: `/blog/${slug}`,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const blogDir = path.join(process.cwd(), 'content/blog');
  const filePath = path.join(blogDir, `${slug}.md`);
  if (!fs.existsSync(filePath)) {
    notFound();
  }

  const fileContent = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = matter(fileContent);
  const htmlContent = await marked.parse(content);

  const words = content.trim().split(/\s+/).length;
  const readMinutes = Math.max(2, Math.ceil(words / 200));

  const matchedTool = data.toolSlug
    ? STARTER_TOOLS.find((t) => t.slug === data.toolSlug)
    : undefined;

  // Load up to 3 related guides
  const relatedPosts = fs
    .readdirSync(blogDir)
    .filter((f) => (f.endsWith('.md') || f.endsWith('.mdx')) && f.replace(/\.mdx?$/, '') !== slug)
    .map((f) => {
      const raw = fs.readFileSync(path.join(blogDir, f), 'utf-8');
      const parsed = matter(raw);
      return {
        slug: f.replace(/\.mdx?$/, ''),
        title: parsed.data.title || f,
        description: parsed.data.description || '',
        date: parsed.data.date || '',
      };
    })
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    .slice(0, 3);

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.ilovetools.org';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: data.title,
        description: data.description,
        datePublished: data.date,
        dateModified: data.date,
        author: {
          '@type': 'Organization',
          name: 'iLoveTools Team',
          url: baseUrl,
        },
        publisher: {
          '@type': 'Organization',
          name: 'iLoveTools',
          url: baseUrl,
        },
        mainEntityOfPage: `${baseUrl}/blog/${slug}`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          { '@type': 'ListItem', position: 2, name: 'Guides & Blog', item: `${baseUrl}/blog` },
          { '@type': 'ListItem', position: 3, name: data.title, item: `${baseUrl}/blog/${slug}` },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5fa] dark:bg-[#0c0c0e] text-neutral-900 dark:text-neutral-100 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-neutral-500 mb-6 flex-wrap">
          <Link href="/" className="hover:text-neutral-900 dark:hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/blog" className="hover:text-neutral-900 dark:hover:text-white transition-colors">
            Guides &amp; Blog
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-neutral-700 dark:text-neutral-300 font-medium truncate max-w-[220px] sm:max-w-xs">
            {data.title}
          </span>
        </nav>

        <article className="bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 rounded-2xl p-6 sm:p-10 shadow-xs">
          {/* Header */}
          <header className="mb-6 pb-6 border-b border-neutral-100 dark:border-neutral-800">
            <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500 mb-3">
              <span className="inline-flex items-center gap-1 font-medium">
                <Clock className="w-3.5 h-3.5" />
                {readMinutes} min read
              </span>
              <span>•</span>
              <span>Updated {data.date}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1 text-[#E5322D] font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                100% Browser-Safe
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white leading-tight mb-3">
              {data.title}
            </h1>
            {data.description && (
              <p className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {data.description}
              </p>
            )}
          </header>

          {/* Top Quick-Jump Bar */}
          {data.toolSlug && (
            <div className="mb-8 p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200/80 dark:border-neutral-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-sm">
                <span className="font-semibold text-neutral-900 dark:text-white">In a hurry? </span>
                <span className="text-neutral-600 dark:text-neutral-300">
                  Skip straight to {matchedTool ? matchedTool.title : 'the free tool'} — no signup needed.
                </span>
              </div>
              <Link
                href={`/${data.toolSlug}`}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#E5322D] hover:bg-[#c92823] text-white text-xs font-semibold transition-colors shrink-0"
              >
                Open {matchedTool ? matchedTool.title : 'Tool'}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

          {/* Markdown Body */}
          <div
            className="space-y-4 leading-relaxed text-[15px] sm:text-base text-neutral-700 dark:text-neutral-300
              [&>h2]:text-xl [&>h2]:sm:text-2xl [&>h2]:font-bold [&>h2]:text-neutral-900 [&>h2]:dark:text-white [&>h2]:mt-8 [&>h2]:mb-3
              [&>h3]:text-lg [&>h3]:font-semibold [&>h3]:text-neutral-900 [&>h3]:dark:text-white [&>h3]:mt-6 [&>h3]:mb-2
              [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:space-y-1.5
              [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:space-y-1.5
              [&_a]:text-[#E5322D] [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-2
              [&>blockquote]:border-l-4 [&>blockquote]:border-[#E5322D] [&>blockquote]:bg-neutral-50 [&>blockquote]:dark:bg-neutral-800/50 [&>blockquote]:px-4 [&>blockquote]:py-3 [&>blockquote]:rounded-r-xl [&>blockquote]:text-sm
              [&_table]:w-full [&_table]:border-collapse [&_table]:text-sm [&_table]:my-6 [&_table]:block [&_table]:overflow-x-auto
              [&_th]:text-left [&_th]:font-semibold [&_th]:p-3 [&_th]:bg-neutral-100 [&_th]:dark:bg-neutral-800 [&_th]:border [&_th]:border-neutral-200 [&_th]:dark:border-neutral-700
              [&_td]:p-3 [&_td]:border [&_td]:border-neutral-200 [&_td]:dark:border-neutral-700
              [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:bg-neutral-100 [&_code]:dark:bg-neutral-800 [&_code]:text-xs [&_code]:font-mono"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />

          {/* Bottom Tool Conversion Card */}
          {data.toolSlug && (
            <div className="mt-10 p-6 rounded-2xl bg-[#E5322D] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
              <div>
                <h3 className="text-lg font-bold">
                  Ready to try {matchedTool ? matchedTool.title : 'this tool'}?
                </h3>
                <p className="text-white/90 text-sm mt-0.5">
                  Runs 100% locally in your browser. Zero uploads, zero watermarks, completely free.
                </p>
              </div>
              <Link
                href={`/${data.toolSlug}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white text-neutral-900 font-bold text-sm hover:bg-neutral-100 transition-colors shrink-0"
              >
                Open Tool Now
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </article>

        {/* Related Guides */}
        {relatedPosts.length > 0 && (
          <section className="mt-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-neutral-900 dark:text-white">
                More Helpful Guides
              </h2>
              <Link href="/blog" className="text-xs font-semibold text-[#E5322D] hover:underline">
                View all guides →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="p-4 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 hover:border-[#E5322D]/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-semibold text-sm text-neutral-900 dark:text-white mb-1.5 line-clamp-2">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2">
                      {rel.description}
                    </p>
                  </div>
                  <span className="mt-3 text-xs font-semibold text-[#E5322D]">Read guide →</span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
