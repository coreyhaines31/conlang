import { ArcDivider } from '@/components/BrandMotifs'
import { SITE_URL } from '@/lib/seo'
import { GeneratorLinks } from './SiteShell'
import { JsonLd } from './JsonLd'

// Server-rendered below the editor so the home page's HTML says what Conlang is. Amp draft copy for Corey's review.

const STEPS = [
  ['Sounds', 'Choose consonants and vowels, or start from one of eight sound styles such as Elvish, Harsh or Japanese-like.'],
  ['Word shapes', 'Set which syllable shapes are allowed (CV, CVC, CCVC and more), how common each is, and which sound pairs never appear.'],
  ['Words and names', 'Generate words that follow those rules, then names for people, places and factions from the same sounds. A seed keeps results repeatable.'],
  ['Script', 'Draw a glyph for each sound, by hand or with optional AI cleanup of your sketch, and see your words in their own alphabet.'],
  ['Grammar', 'Add prefixes, suffixes, infixes and circumfixes, and pick a word order such as SVO or SOV.'],
  ['Sample phrases', 'Test the language on phrase packs for everyday talk, fantasy dialogue and sci-fi, and keep the words you like in a lexicon.'],
  ['Export and share', 'Download a language as JSON at any time, or save it to a free account and share it at its own public link.'],
] as const

const FAQ = [
  {
    q: 'Is Conlang free?',
    a: 'Yes. Every part of the editor is free to use, and you can start without signing up.',
  },
  {
    q: 'Do I need an account?',
    a: 'No. Drafts are saved in your browser. A free account, which signs you in with an emailed link instead of a password, adds a lexicon for words and meanings, version history, saving across devices, and public sharing.',
  },
  {
    q: 'Can Conlang translate English into my language?',
    a: 'Not automatically. It generates words from your sounds, and you decide what they mean in the lexicon. When a sample phrase uses a word your language does not have yet, Conlang fills in a generated stand-in you can keep or replace.',
  },
  {
    q: 'Will I get the same words if I come back later?',
    a: 'Yes. Word generation is seeded: the same sounds, syllable rules and seed always produce the same words. Change the seed to get a different set.',
  },
  {
    q: 'Can I create a writing system?',
    a: 'Yes. The Script tab lets you draw a glyph for each sound, map glyphs to sounds, and preview words in your script.',
  },
  {
    q: 'Can I use Conlang for a novel or a tabletop game?',
    a: 'That is what most people build with it: names, places and phrases for a fictional culture. The name generators below are a quick way to start.',
  },
  {
    q: 'Can I get my language out of Conlang?',
    a: 'Yes. Export downloads the whole language as a JSON file, including its lexicon, and Import loads it back.',
  },
]

const softwareJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/#app`,
      name: 'Conlang',
      url: SITE_URL,
      description:
        'A free conlang maker and language generator. Define sounds, generate words and names, design a script, and share your constructed language.',
      applicationCategory: 'DesignApplication',
      operatingSystem: 'Web',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Conlang',
      url: SITE_URL,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Conlang',
      url: SITE_URL,
      logo: `${SITE_URL}/conlang-icon.svg`,
      founder: { '@type': 'Person', '@id': 'https://corey.co/#person', name: 'Corey Haines', url: 'https://corey.co' },
    },
  ],
}

export function HomeContent() {
  return (
    <div className="border-t bg-background">
      <JsonLd data={softwareJsonLd} />
      <div className="mx-auto max-w-3xl space-y-12 px-4 py-16">
        <section className="space-y-3">
          <h1 className="text-2xl font-semibold tracking-tight">Conlang maker: create your own language</h1>
          <p className="leading-relaxed text-muted-foreground">
            Conlang is a free conlang maker and language generator. Pick a handful of sounds and it generates words that
            fit them, then helps you grow those words into names, phrases, a writing system and a grammar. Writers,
            game masters and worldbuilders use it to give a fictional culture a language that sounds consistent from the
            first word to the last.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight">How it works</h2>
          <ol className="space-y-3">
            {STEPS.map(([title, body], i) => (
              <li key={title} className="grid grid-cols-[2rem_1fr] gap-2">
                <span aria-hidden="true" className="font-mono text-muted-foreground">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight">Questions</h2>
          {FAQ.map(({ q, a }) => (
            <div key={q} className="space-y-1">
              <h3 className="font-semibold">{q}</h3>
              <p className="leading-relaxed text-muted-foreground">{a}</p>
            </div>
          ))}
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight">Generators and guides</h2>
          <p className="leading-relaxed text-muted-foreground">
            Need names before you need a language? Each name generator below is built on its own sound system, so you can
            open the names in the editor and grow them into a full language.
          </p>
          <GeneratorLinks />
        </section>

        <ArcDivider />
      </div>
    </div>
  )
}
