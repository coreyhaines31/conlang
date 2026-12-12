import Link from 'next/link'
import { Breadcrumbs, SiteShell, linkClass } from '@/components/seo/SiteShell'
import { LanguageSampleView } from '@/components/seo/LanguageSampleView'
import { sampleLanguage } from '@/lib/language-samples'
import { pageMetadata } from '@/lib/seo'

// Amp draft copy for Corey's review.
export const metadata = pageMetadata({
  title: 'Fantasy Language Generator: Elvish, Orcish, Alien and More | Conlang',
  description:
    'Compare five fantasy sound styles side by side, from airy and elvish to orcish, harsh and alien, with generated words and fantasy phrases for each.',
  path: '/fantasy-language-generator',
})

const STYLES = [
  { id: 'airy', fit: 'Sky folk, spirits, a gentle river culture.', names: null },
  { id: 'elvish', fit: 'Old, graceful peoples.', names: '/names/elf' },
  { id: 'harsh', fit: 'Mountain clans and northern raiders.', names: '/names/dwarf' },
  { id: 'orcish', fit: 'Warbands and anything that should sound dangerous.', names: '/names/orc' },
  { id: 'alien', fit: 'Non-human minds, deep-sea or off-world cultures.', names: '/names/alien' },
]

const SEED = 1207

export default function FantasyLanguageGeneratorPage() {
  return (
    <SiteShell>
      <div className="space-y-4">
        <Breadcrumbs
          items={[
            { name: 'Conlang', path: '/' },
            { name: 'Fantasy language generator', path: '/fantasy-language-generator' },
          ]}
        />
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Fantasy language generator</h1>
        <p className="max-w-[60ch] text-lg text-muted-foreground">
          In fantasy, how a language sounds tells readers who speaks it before they learn a single word. Here are five
          sound styles from the editor, each generating words and the same fantasy phrases, so you can hear the
          difference side by side.
        </p>
      </div>

      {STYLES.map(style => {
        const sample = sampleLanguage(style.id, SEED, { words: 8, names: 3, phraseIds: ['f2', 'f4', 'f5', 'f7', 'f10'] })
        return (
          <section key={style.id} className="space-y-4 border-t pt-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-2xl font-semibold tracking-tight">{sample.presetName}</h2>
              <Link href={`/?preset=${style.id}`} className={`text-sm ${linkClass}`}>
                Open {sample.presetName} in the editor
              </Link>
            </div>
            <p className="text-muted-foreground">
              {sample.presetDescription}. Suits: {style.fit}
              {style.names && (
                <>
                  {' '}
                  For names tuned from this style, see the{' '}
                  <Link href={style.names} className={linkClass}>
                    {style.names.replace('/names/', '')} name generator
                  </Link>
                  .
                </>
              )}
            </p>
            <LanguageSampleView sample={sample} />
          </section>
        )
      })}

      <section className="space-y-3 border-t pt-8">
        <h2 className="text-xl font-semibold tracking-tight">Making a fantasy language sound right</h2>
        <p className="leading-relaxed">
          Readers judge a fantasy language in a few syllables, mostly from two things: which consonants it uses and how
          many syllables end in a vowel. Soft sounds like l, r, m and w and open syllables read as graceful or ancient, as
          in the Airy and Elvish styles above. Stops like k, g and t, clusters like gr and kr, and closed syllables read as
          hard or warlike, as in Harsh and Orcish. Sounds English lacks, like the glottal stop or tl, read as strange,
          which is what the Alien style is for.
        </p>
        <p className="leading-relaxed">
          The most useful trick is contrast. If two cultures in your world are rivals, give them different styles; if
          they share an ancestor, give them the same sounds and change only the syllable shapes. Readers will feel the
          relationship without an appendix.
        </p>
        <p className="leading-relaxed">
          These are starting points, not finished languages. Open one in the editor to change the sounds, give words
          meanings, add grammar and draw a script. For a longer guide to the choices involved, read{' '}
          <a href="https://corey.co/blog/how-to-make-your-own-language" className={linkClass}>
            How to make your own language
          </a>
          . Or let chance pick for you with the{' '}
          <Link href="/random-language-generator" className={linkClass}>
            random language generator
          </Link>
          .
        </p>
      </section>
    </SiteShell>
  )
}
