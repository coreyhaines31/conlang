import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://conlang.app', changeFrequency: 'weekly', priority: 1 },
    { url: 'https://conlang.app/about', changeFrequency: 'monthly', priority: 0.5 },
  ]
}
