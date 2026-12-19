import React from 'react';
import { Metadata } from 'next';
import LocalizedToolPage, { generateLocalizedMetadata } from '@/components/LocalizedToolPage';
import { STARTER_TOOLS } from '@/config/tools';

interface PageProps {
  params: Promise<{ toolSlug: string }>;
}

export const dynamic = 'force-static';
export const dynamicParams = false;
export const revalidate = 86400;

export async function generateStaticParams() {
  return STARTER_TOOLS.map((tool) => ({ toolSlug: tool.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { toolSlug } = await params;
  return generateLocalizedMetadata('gu', toolSlug);
}

export default async function GujaratiToolPage({ params }: PageProps) {
  const { toolSlug } = await params;
  return <LocalizedToolPage lang="gu" toolSlug={toolSlug} />;
}
