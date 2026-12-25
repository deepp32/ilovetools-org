import React from 'react';
import {
  Sheet,
  Presentation,
  FileText,
  Minimize2,
  Image as ImageIcon,
  Video,
  Crop,
  Scissors,
  Layers,
  FileImage,
  RotateCw,
  Film,
  VolumeX,
  Stamp,
  QrCode,
  Key,
  AlignLeft,
  Type,
  Maximize,
  FileArchive,
  Music,
  Hash,
} from 'lucide-react';

export const TOOL_ICON_MAP: Record<string, React.ElementType> = {
  Sheet,
  Presentation,
  FileText,
  Minimize2,
  Image: ImageIcon,
  Video,
  Crop,
  Scissors,
  Layers,
  FileImage,
  RotateCw,
  Film,
  VolumeX,
  Stamp,
  QrCode,
  Key,
  AlignLeft,
  Type,
  Maximize,
  FileArchive,
  Music,
  Hash,
};

export const PORTAL_SLUGS = new Set([
  'compress-pdf-to-100kb',
  'compress-pdf-to-200kb',
  'resize-signature-to-20kb',
  'compress-image-to-50kb',
  'compress-image-to-100kb',
]);

export function getToolIconTheme(slug: string, category: string): string {
  if (slug === 'pdf-to-excel') return 'bg-emerald-600 text-white';
  if (slug === 'pdf-to-word' || slug === 'word-to-pdf') return 'bg-blue-600 text-white';
  if (slug === 'pdf-to-powerpoint') return 'bg-orange-500 text-white';
  if (
    slug === 'pdf-to-jpg' ||
    slug === 'image-to-pdf' ||
    slug === 'png-to-jpg' ||
    slug === 'jpg-to-png'
  ) {
    return 'bg-amber-500 text-white';
  }
  if (category === 'compress') return 'bg-emerald-600 text-white';
  if (category === 'pdf') return 'bg-rose-600 text-white';
  if (category === 'edit') return 'bg-blue-600 text-white';
  if (category === 'media') return 'bg-orange-500 text-white';
  if (category === 'convert') return 'bg-violet-600 text-white';
  return 'bg-neutral-800 text-white dark:bg-neutral-700';
}

export function getClusterIconTheme(clusterSlug: string): {
  Icon: React.ElementType;
  badgeColor: string;
} {
  if (clusterSlug === 'pdf-tools') return { Icon: FileText, badgeColor: 'bg-rose-600 text-white' };
  if (clusterSlug === 'image-tools') return { Icon: ImageIcon, badgeColor: 'bg-emerald-600 text-white' };
  if (clusterSlug === 'video-tools') return { Icon: Video, badgeColor: 'bg-orange-500 text-white' };
  return { Icon: Layers, badgeColor: 'bg-violet-600 text-white' };
}
