import Link from 'next/link'
import { Breadcrumbs, SiteShell, linkClass } from '@/components/seo/SiteShell'
import { RandomLanguageIsland } from '@/components/seo/RandomLanguageIsland'
import { PHONOLOGY_PRESETS } from '@/lib/presets'
import { pageMetadata } from '@/lib/seo'

// Amp draft copy for Corey's review.
export const metadata = pageMetadata({
  title: 'Random Language Generator: Roll a New Conlang in One Click | Conlang',
  description:
    'Roll a random language: a random sound style and seed give you new words, names and phrases every time. Keep any roll by opening it in the editor.',
  path: '/random-language-generator',
})

export default function RandomLanguageGeneratorPage() {
  return (
    <SiteShell>
      <div className="space-y-4">
        <Breadcrumbs
          items={[
            { name: 'Conlang', path: '/' },
            { name: 'Random language generator', path: '/random-language-generator' },
          ]}
        />
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Random language generator</h1>
        <p className="max-w-[60ch] text-lg text-muted-foreground">
          Press Re-roll and get a different language: a random sound style, a random seed, and the words, names and
          phrases they produce. When one catches your ear, keep it.
        </p>
      </div>

      <RandomLanguageIsland initial={{ presetId: 'arabic', seed: 90210 }} />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">What gets randomized</h2>
        <p className="leading-relaxed">
          Two things change on every roll. The first is the sound style, picked from the {PHONOLOGY_PRESETS.length} in the
          editor: {PHONOLOGY_PRESETS.map(p => p.name).join(', ')}. Each one is a set of consonants, vowels and weighted
          syllable shapes, so switching styles changes the whole character of the language. The second is the seed, a
          number that decides which words those sounds produce. The same style can give you hundreds of distinct
          vocabularies, one per seed.
        </p>
        <p className="leading-relaxed">
          Random does not mean unrepeatable. The heading above each roll shows its style and seed, and Keep this one opens
          exactly that combination as a new draft in the editor, so the words you liked are the words you get.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Good uses for a random language</h2>
        <ul className="list-disc space-y-2 pl-5 leading-relaxed">
          <li>A one-session culture for a tabletop game, when players wander somewhere you never planned.</li>
          <li>A writing prompt: roll until a word suggests a character or a place, then write about it.</li>
          <li>Background chatter in a story, where a foreign language should sound consistent but needs no grammar.</li>
          <li>A starting point you then shape by hand, which is often faster than a blank page.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">From a roll to a real language</h2>
        <p className="leading-relaxed">
          A roll gives you sounds and raw words. In the editor you can change any sound, add the words you want to keep
          to a lexicon with meanings, set word order and affixes, and draw a script. If you would rather choose the sound
          style yourself, the{' '}
          <Link href="/fantasy-language-generator" className={linkClass}>
            fantasy language generator
          </Link>{' '}
          shows five styles side by side, and the{' '}
          <Link href="/language-generator" className={linkClass}>
            language generator
          </Link>{' '}
          explains each part of a generated language.
        </p>
      </section>
    </SiteShell>
  )
}
