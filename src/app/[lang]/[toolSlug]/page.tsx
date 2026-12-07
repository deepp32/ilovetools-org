import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ToolWorkspace from '@/components/ToolWorkspace';
import { STARTER_TOOLS, ToolConfig } from '@/config/tools';
import { getLocalizedToolMeta, LANG_LABELS, SupportedLang } from '@/config/i18n';

interface LocalizedPageProps {
  params: Promise<{ lang: string; toolSlug: string }>;
}

const LOCALIZED_LANGS: SupportedLang[] = ['hi', 'gu'];

export const dynamic = 'force-static';
export const dynamicParams = false;
export const revalidate = 86400;

export async function generateStaticParams() {
  const paths: { lang: string; toolSlug: string }[] = [];
  for (const lang of LOCALIZED_LANGS) {
    for (const tool of STARTER_TOOLS) {
      paths.push({ lang, toolSlug: tool.slug });
    }
  }
  return paths;
}

export async function generateMetadata({ params }: LocalizedPageProps): Promise<Metadata> {
  const { lang, toolSlug } = await params;
  if (lang !== 'hi' && lang !== 'gu') {
    return { title: 'Not Found — iLoveTools' };
  }
  const tool = STARTER_TOOLS.find((t) => t.slug === toolSlug);
  if (!tool) {
    return { title: 'Tool Not Found — iLoveTools' };
  }

  const copy = getLocalizedToolMeta(tool, lang);

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      url: `/${lang}/${tool.slug}`,
      type: 'website',
      siteName: 'iLoveTools',
      locale: lang === 'hi' ? 'hi_IN' : 'gu_IN',
      images: [
        {
          url: '/producthunt_gallery.jpg',
          width: 1200,
          height: 630,
          alt: copy.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.metaTitle,
      description: copy.metaDescription,
      images: ['/producthunt_gallery.jpg'],
    },
    alternates: {
      canonical: `/${lang}/${tool.slug}`,
      languages: {
        en: `/${tool.slug}`,
        hi: `/hi/${tool.slug}`,
        gu: `/gu/${tool.slug}`,
        'x-default': `/${tool.slug}`,
      },
    },
  };
}

export default async function LocalizedToolPage({ params }: LocalizedPageProps) {
  const { lang, toolSlug } = await params;
  if (lang !== 'hi' && lang !== 'gu') {
    notFound();
  }
  const tool = STARTER_TOOLS.find((t) => t.slug === toolSlug);
  if (!tool) {
    notFound();
  }

  const copy = getLocalizedToolMeta(tool, lang);
  const localizedTool: ToolConfig = {
    ...tool,
    title: copy.title,
    metaTitle: copy.metaTitle,
    metaDescription: copy.metaDescription,
  };

  const relatedTools: ToolConfig[] = (tool.relatedToolSlugs || [])
    .map((slug) => STARTER_TOOLS.find((t) => t.slug === slug))
    .filter((t): t is ToolConfig => Boolean(t));

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.ilovetools.org';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: copy.title,
        url: `${baseUrl}/${lang}/${tool.slug}`,
        inLanguage: lang,
        description: copy.metaDescription,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: copy.title, item: `${baseUrl}/${lang}/${tool.slug}` },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <div className="w-full max-w-5xl mx-auto px-4 pt-3 flex items-center justify-end gap-2 text-xs">
        <span className="text-neutral-500">Language:</span>
        <Link href={`/${tool.slug}`} className="px-2 py-0.5 rounded border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800">
          {LANG_LABELS.en}
        </Link>
        <Link href={`/hi/${tool.slug}`} className={`px-2 py-0.5 rounded border ${lang === 'hi' ? 'border-rose-500 text-rose-600 font-semibold' : 'border-neutral-200 dark:border-neutral-800'}`}>
          {LANG_LABELS.hi}
        </Link>
        <Link href={`/gu/${tool.slug}`} className={`px-2 py-0.5 rounded border ${lang === 'gu' ? 'border-rose-500 text-rose-600 font-semibold' : 'border-neutral-200 dark:border-neutral-800'}`}>
          {LANG_LABELS.gu}
        </Link>
      </div>
      <main className="flex-1">
        <ToolWorkspace tool={localizedTool} relatedTools={relatedTools} />
      </main>
      <Footer />
    </div>
  );
}
