import Link from 'next/link'
import { Breadcrumbs, EditorCta, SiteShell, linkClass } from '@/components/seo/SiteShell'
import { NAME_PAGE_CONTENT } from '@/lib/name-generator-content'
import { generateGroupNames, NAME_GENERATORS } from '@/lib/name-generators'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Fantasy Name Generators: Elf, Dwarf, Dragon, Kingdom and More | Conlang',
  description:
    'Fantasy name generators built on real sound systems: elves, dwarves, orcs, dragons, aliens, kingdoms and towns. See the sounds behind every name and turn them into a language.',
  path: '/names',
})

export default function NamesHub() {
  const groups = [
    { heading: 'People and creatures', kind: 'people' as const },
    { heading: 'Places', kind: 'places' as const },
  ]
  return (
    <SiteShell>
      <div className="space-y-4">
        <Breadcrumbs
          items={[
            { name: 'Conlang', path: '/' },
            { name: 'Name generators', path: '/names' },
          ]}
        />
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Fantasy name generators</h1>
        <p className="max-w-[60ch] text-lg text-muted-foreground">
          Each generator here builds names from its own small sound system: a set of consonants, vowels and syllable
          shapes, plus the naming patterns a culture would use. Names from one page sound related, and you can open any
          of them in the editor to grow the sounds into a full language.
        </p>
      </div>

      {groups.map(({ heading, kind }) => (
        <section key={kind} className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight">{heading}</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {NAME_GENERATORS.filter(g => g.kind === kind).map(g => {
              const content = NAME_PAGE_CONTENT[g.slug]
              const sample = generateGroupNames(g, g.groups[0], g.seed, 3)
              return (
                <li key={g.slug} className="space-y-1 rounded-lg border bg-card p-4">
                  <Link href={`/names/${g.slug}`} className={`font-semibold ${linkClass}`}>
                    {content.h1}
                  </Link>
                  <p className="text-sm text-muted-foreground">{content.summary}</p>
                  <p className="text-sm font-medium">{sample.join(', ')}</p>
                </li>
              )
            })}
          </ul>
        </section>
      ))}

      <section className="space-y-3 border-t pt-8">
        <h2 className="text-xl font-semibold tracking-tight">Why a sound system makes better names</h2>
        <p className="leading-relaxed">
          Most name generators glue together random syllables from a list. That works for one name, but a cast of
          characters built that way sounds like it came from twenty different places. Real names sound related because
          the people who use them share a language: the same sounds, the same ways of building a syllable, the same
          endings. Each generator here starts from one of those sound systems, so the names it gives you belong together.
        </p>
        <p className="leading-relaxed">
          Every page shows its consonants, vowels and syllable shapes, and explains the naming patterns it adds, such as
          house names, clan endings or settlement suffixes. When you find a set you like, the editor can use the same
          sounds to make ordinary words, sample phrases and a writing system.
        </p>
      </section>

      <EditorCta
        href="/"
        title="Build the language behind the names"
        body="Start from a sound style in the editor, generate words and names, and save it as a draft in your browser."
      />
    </SiteShell>
  )
}
