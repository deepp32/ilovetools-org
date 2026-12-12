import { MetadataRoute } from 'next';
import { STARTER_TOOLS } from '@/config/tools';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.ilovetools.org';
  const stableReleaseDate = new Date('2026-11-20T00:00:00.000Z');
  const recentUpdateDate = new Date('2026-11-25T00:00:00.000Z');

  // Priority flagship tools being indexed & boosted from live search queries
  const prioritySlugs = new Set([
    'resize-pdf-to-a4',
    'pdf-to-zip',
    'compress-pdf-to-200kb',
    'crop-video',
    'compress-video',
    'word-to-pdf',
    'video-to-mp3',
    'video-to-gif',
    'compress-image',
    'merge-pdf',
    'password-generator',
    'pdf-to-excel',
    'image-to-pdf',
  ]);

  const toolUrls = STARTER_TOOLS.flatMap((tool) => {
    const isPriority = prioritySlugs.has(tool.slug);
    const freq = (isPriority ? 'daily' : 'weekly') as 'daily' | 'weekly';
    const lastMod = isPriority ? recentUpdateDate : stableReleaseDate;
    return [
      {
        url: `${baseUrl}/${tool.slug}`,
        lastModified: lastMod,
        changeFrequency: freq,
        priority: isPriority ? 1.0 : 0.9,
      },
      {
        url: `${baseUrl}/hi/${tool.slug}`,
        lastModified: recentUpdateDate,
        changeFrequency: freq,
        priority: isPriority ? 0.9 : 0.8,
      },
      {
        url: `${baseUrl}/gu/${tool.slug}`,
        lastModified: recentUpdateDate,
        changeFrequency: freq,
        priority: isPriority ? 0.9 : 0.8,
      },
    ];
  });

  return [
    {
      url: baseUrl,
      lastModified: recentUpdateDate,
      changeFrequency: 'daily' as const,
      priority: 1.0,
    },
    ...toolUrls,
    {
      url: `${baseUrl}/about`,
      lastModified: recentUpdateDate,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: recentUpdateDate,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: stableReleaseDate,
      changeFrequency: 'monthly' as const,
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: stableReleaseDate,
      changeFrequency: 'monthly' as const,
      priority: 0.3,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: recentUpdateDate,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/compress-pdf-for-visa`,
      lastModified: recentUpdateDate,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
  ];
}
