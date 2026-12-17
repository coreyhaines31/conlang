import type { MetadataRoute } from 'next'
import { NAME_GENERATORS } from '@/lib/name-generators'
import { LANGUAGE_GENERATOR_PAGES, SITE_URL } from '@/lib/seo'

// Shared /l/ pages are left out on purpose: they are noindex for now.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/about`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/names`, changeFrequency: 'monthly', priority: 0.8 },
    ...NAME_GENERATORS.map(g => ({ url: `${SITE_URL}/names/${g.slug}`, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...LANGUAGE_GENERATOR_PAGES.map(p => ({ url: `${SITE_URL}${p.path}`, changeFrequency: 'monthly' as const, priority: 0.7 })),
  ]
}
