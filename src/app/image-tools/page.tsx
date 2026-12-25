import React from 'react';
import { Metadata } from 'next';
import ClusterHubPage from '@/components/ClusterHubPage';
import { getClusterBySlug } from '@/config/clusters';

const cluster = getClusterBySlug('image-tools')!;

export const metadata: Metadata = {
  title: cluster.metaTitle,
  description: cluster.metaDescription,
  alternates: { canonical: `/${cluster.slug}` },
  openGraph: {
    title: cluster.metaTitle,
    description: cluster.metaDescription,
    url: `/${cluster.slug}`,
    type: 'website',
    siteName: 'iLoveTools',
  },
};

export default function ImageToolsHubPage() {
  return <ClusterHubPage cluster={cluster} />;
}
