import React from 'react';
import Link from 'next/link';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { ArrowRight, ChevronRight, ShieldCheck, BookOpen } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { STARTER_TOOLS } from '@/config/tools';
import { ClusterConfig, TOPIC_CLUSTERS } from '@/config/clusters';

interface ClusterHubPageProps {
  cluster: ClusterConfig;
}

export default function ClusterHubPage({ cluster }: ClusterHubPageProps) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.ilovetools.org';
  const tools = cluster.toolSlugs
    .map((slug) => STARTER_TOOLS.find((t) => t.slug === slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const blogDir = path.join(process.cwd(), 'content/blog');
  const guides = cluster.blogSlugs
    .map((slug) => {
      const filePath = path.join(blogDir, `${slug}.md`);
      if (!fs.existsSync(filePath)) return null;
      const { data } = matter(fs.readFileSync(filePath, 'utf-8'));
      return {
        slug,
        title: (data.title as string) || slug,
        description: (data.description as string) || '',
      };
    })
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  const siblingClusters = TOPIC_CLUSTERS.filter((c) => c.slug !== cluster.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${baseUrl}/${cluster.slug}#collection`,
        url: `${baseUrl}/${cluster.slug}`,
        name: cluster.metaTitle,
        description: cluster.metaDescription,
        isPartOf: { '@id': `${baseUrl}/#website` },
        publisher: { '@id': `${baseUrl}/#organization` },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: tools.map((tool, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: tool.title,
            url: `${baseUrl}/${tool.slug}`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: cluster.name, item: `${baseUrl}/${cluster.slug}` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: cluster.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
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

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8 sm:py-12 space-y-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-neutral-500">
          <Link href="/" className="hover:text-neutral-900 dark:hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-neutral-800 dark:text-neutral-200 font-medium">{cluster.name}</span>
        </nav>

        {/* Hero */}
        <section className="bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 rounded-2xl p-6 sm:p-10 shadow-xs">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E5322D] mb-2">
            <ShieldCheck className="w-4 h-4" />
            {cluster.heroEyebrow}
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white mb-3">
            {cluster.heroHeading}
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 text-base max-w-3xl leading-relaxed">
            {cluster.heroSummary}
          </p>
        </section>

        {/* Tool Cards Grid */}
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white mb-5">
            All {cluster.name} ({tools.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tools.map((tool) => (
              <Link
                key={tool.id}
                href={`/${tool.slug}`}
                className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 hover:border-[#E5322D]/50 transition-all shadow-xs flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="font-bold text-base text-neutral-900 dark:text-white group-hover:text-[#E5322D] transition-colors">
                      {tool.title}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-[#E5322D] group-hover:translate-x-0.5 transition-all shrink-0" />
                  </div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {tool.shortDesc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs text-neutral-500">
                  <span>100% Local Browser</span>
                  <span className="uppercase font-mono">.{tool.outputExtension}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Workflow Cheat Sheet Table */}
        <section className="bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 rounded-2xl p-6 sm:p-8">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">
            {cluster.cheatSheetTitle}
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800 text-left text-neutral-500">
                  <th className="py-3 pr-4 font-semibold">What You Need</th>
                  <th className="py-3 pr-4 font-semibold">Best Tool</th>
                  <th className="py-3 font-semibold">Output Target</th>
                </tr>
              </thead>
              <tbody>
                {cluster.cheatSheetRows.map((row) => (
                  <tr
                    key={row.toolSlug + row.goal}
                    className="border-b border-neutral-100 dark:border-neutral-800/70"
                  >
                    <td className="py-3 pr-4 text-neutral-700 dark:text-neutral-300">{row.goal}</td>
                    <td className="py-3 pr-4">
                      <Link
                        href={`/${row.toolSlug}`}
                        className="font-semibold text-[#E5322D] hover:underline"
                      >
                        {row.recommendedTool} →
                      </Link>
                    </td>
                    <td className="py-3 text-neutral-600 dark:text-neutral-400">{row.targetSpec}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Supporting Guides */}
        {guides.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#E5322D]" />
                Step-by-Step {cluster.name} Guides
              </h2>
              <Link href="/blog" className="text-xs font-semibold text-[#E5322D] hover:underline">
                All Guides →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {guides.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/blog/${guide.slug}`}
                  className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 hover:border-[#E5322D]/40 transition-all"
                >
                  <h3 className="font-bold text-base text-neutral-900 dark:text-white mb-1.5">
                    {guide.title}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 mb-3">
                    {guide.description}
                  </p>
                  <span className="text-xs font-semibold text-[#E5322D]">Read guide →</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* FAQs */}
        <section className="bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {cluster.faqs.map((faq) => (
              <div
                key={faq.question}
                className="pb-4 border-b border-neutral-100 dark:border-neutral-800 last:border-b-0 last:pb-0"
              >
                <h3 className="font-semibold text-base text-neutral-900 dark:text-white mb-1">
                  {faq.question}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Other Tool Hubs */}
        <section className="pt-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-500 mb-3">
            Explore Other Tool Hubs
          </h2>
          <div className="flex flex-wrap gap-3">
            {siblingClusters.map((sib) => (
              <Link
                key={sib.slug}
                href={`/${sib.slug}`}
                className="px-4 py-2 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 hover:border-[#E5322D]/40 text-sm font-semibold text-neutral-800 dark:text-neutral-200 transition-colors"
              >
                {sib.name} →
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
