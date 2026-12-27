import type { MetadataRoute } from 'next';
import { getLiveTools, toolHref } from '@/lib/data/tools';

const BASE_URL = 'https://zaibitools.com';
const LAST_MODIFIED = new Date('2026-10-30');
const NEW_TOOLS_MODIFIED = new Date('2026-12-26');
const NEW_TOOLS = new Set(['gps-photo-stamp', 'fpsc-photo-maker', 'increase-image-size', 'signature-background-remover']);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE_URL,
      lastModified: NEW_TOOLS_MODIFIED,
      changeFrequency: 'weekly',
      priority: 1
    },
    ...getLiveTools().map((tool) => ({
      url: `${BASE_URL}${toolHref(tool)}`,
      lastModified: tool.pro ? new Date('2026-12-27') : NEW_TOOLS.has(tool.id) ? NEW_TOOLS_MODIFIED : LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.9
    })),
    {
      url: `${BASE_URL}/about`,
      lastModified: NEW_TOOLS_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.5
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'yearly',
      priority: 0.3
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'yearly',
      priority: 0.3
    }
  ];
}
