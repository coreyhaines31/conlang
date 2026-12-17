import type { Metadata } from 'next'

export const SITE_URL = 'https://conlang.app'
export const GUIDE_URL = 'https://corey.co/blog/how-to-make-your-own-language'

const OG_IMAGE = { url: '/og-image.png', width: 1200, height: 630, alt: 'A new Conlang language generating its first words' }

/** The language generator landing pages. The sitemap, footer and llms.txt list them from here. */
export const LANGUAGE_GENERATOR_PAGES = [
  {
    path: '/language-generator',
    label: 'Language generator',
    summary: 'What a generated language contains, with a full sample: sounds, words, names and phrases.',
  },
  {
    path: '/random-language-generator',
    label: 'Random language generator',
    summary: 'Roll a random sound style and seed, and get a different language every time.',
  },
  {
    path: '/fantasy-language-generator',
    label: 'Fantasy language generator',
    summary: 'Five fantasy sound styles side by side, from airy and elvish to orcish and alien.',
  },
]

// Page-level openGraph and twitter replace the root layout's whole objects, so each page sets them in full.
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: `${SITE_URL}${path}`, siteName: 'Conlang', images: [OG_IMAGE], locale: 'en_US', type: 'website' },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE.url] },
  }
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
    })),
  }
}
