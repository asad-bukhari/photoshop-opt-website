import type { MetadataRoute } from 'next';
import { getLiveTools, toolHref } from '@/lib/data/tools';

const BASE_URL = 'https://zaibitools.com';
const RELEASE_DATE = new Date('2026-12-27');
const LAST_MODIFIED = new Date('2026-10-30');
const NEW_TOOLS_MODIFIED = new Date('2026-12-26');
const NEW_TOOLS = new Set(['gps-photo-stamp', 'fpsc-photo-maker', 'increase-image-size', 'signature-background-remover']);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE_URL,
      lastModified: RELEASE_DATE,
      changeFrequency: 'weekly',
      priority: 1
    },
    ...getLiveTools().map((tool) => ({
      url: `${BASE_URL}${toolHref(tool)}`,
      lastModified: tool.pro ? RELEASE_DATE : NEW_TOOLS.has(tool.id) ? NEW_TOOLS_MODIFIED : LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.9
    })),
    {
      url: `${BASE_URL}/about`,
      lastModified: RELEASE_DATE,
      changeFrequency: 'monthly',
      priority: 0.5
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: RELEASE_DATE,
      changeFrequency: 'yearly',
      priority: 0.3
    },
    {
      url: `${BASE_URL}/pricing`,
      lastModified: RELEASE_DATE,
      changeFrequency: 'monthly',
      priority: 0.5
    },
    {
      url: `${BASE_URL}/refund-policy`,
      lastModified: RELEASE_DATE,
      changeFrequency: 'yearly',
      priority: 0.3
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: RELEASE_DATE,
      changeFrequency: 'yearly',
      priority: 0.3
    }
  ];
}
