import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { NameGeneratorIsland } from '@/components/seo/NameGeneratorIsland'
import { Breadcrumbs, EditorCta, SiteShell, linkClass } from '@/components/seo/SiteShell'
import { SoundInventory } from '@/components/seo/SoundInventory'
import { NAME_PAGE_CONTENT } from '@/lib/name-generator-content'
import { getNameGenerator, NAME_GENERATORS, NAME_RULES } from '@/lib/name-generators'
import { PHONOLOGY_PRESETS } from '@/lib/presets'
import { pageMetadata } from '@/lib/seo'

type PageProps = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return NAME_GENERATORS.map(g => ({ slug: g.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const content = NAME_PAGE_CONTENT[slug]
  if (!content) return {}
  return pageMetadata({ title: content.title, description: content.description, path: `/names/${slug}` })
}

export default async function NameGeneratorPage({ params }: PageProps) {
  const { slug } = await params
  const gen = getNameGenerator(slug)
  const content = NAME_PAGE_CONTENT[slug]
  if (!gen || !content) notFound()
  const basePreset = PHONOLOGY_PRESETS.find(p => p.id === gen.basePreset)

  return (
    <SiteShell>
      <div className="space-y-4">
        <Breadcrumbs
          items={[
            { name: 'Conlang', path: '/' },
            { name: 'Name generators', path: '/names' },
            { name: content.h1, path: `/names/${slug}` },
          ]}
        />
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{content.h1}</h1>
        <p className="max-w-[60ch] text-lg text-muted-foreground">{content.intro}</p>
      </div>

      <NameGeneratorIsland slug={slug} />

      <section className="space-y-4 border-t pt-8">
        <h2 className="text-xl font-semibold tracking-tight">The sound system behind these names</h2>
        <p className="text-sm text-muted-foreground">
          Every name above comes from these sounds and syllable shapes
          {basePreset ? <>, tuned from the editor&apos;s {basePreset.name} preset</> : null}.
        </p>
        <SoundInventory definition={gen.definition}>
          {gen.groups.map(group => (
            <div key={group.id} className="contents">
              <dt className="text-sm text-muted-foreground">{group.label}</dt>
              <dd className="text-sm">{group.pattern}</dd>
            </div>
          ))}
          <dt className="text-sm text-muted-foreground">Readability</dt>
          <dd className="text-sm">
            No more than {NAME_RULES.maxConsonants} consonant sounds or {gen.maxVowels ?? NAME_RULES.maxVowels} vowels
            in a row, and only clusters a reader can say at the start and end of a name.
          </dd>
        </SoundInventory>
      </section>

      <EditorCta
        href={`/?names=${slug}`}
        title="Turn these names into a full language"
        body="Open this sound system as a new draft in the editor: generate everyday words, sample phrases, a script and grammar from the same sounds. Your existing drafts stay as they are."
      />

      <article className="space-y-10">
        {[content.sound, content.conventions].map(section => (
          <section key={section.heading} className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">{section.heading}</h2>
            {section.paragraphs.map(p => (
              <p key={p.slice(0, 32)} className="leading-relaxed">
                {p}
              </p>
            ))}
          </section>
        ))}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight">{content.tips.heading}</h2>
          <ul className="list-disc space-y-2 pl-5 leading-relaxed">
            {content.tips.items.map(item => (
              <li key={item.slice(0, 32)}>{item}</li>
            ))}
          </ul>
        </section>
        <section className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight">Questions</h2>
          {content.faq.map(({ q, a }) => (
            <div key={q} className="space-y-1">
              <h3 className="font-semibold">{q}</h3>
              <p className="leading-relaxed text-muted-foreground">{a}</p>
            </div>
          ))}
        </section>
      </article>

      <section className="space-y-4 border-t pt-8">
        <h2 className="text-xl font-semibold tracking-tight">Related name generators</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {gen.related.map(r => (
            <li key={r} className="rounded-lg border bg-card p-4">
              <Link href={`/names/${r}`} className={`font-semibold ${linkClass}`}>
                {NAME_PAGE_CONTENT[r].h1}
              </Link>
              <p className="mt-1 text-sm text-muted-foreground">{NAME_PAGE_CONTENT[r].summary}</p>
            </li>
          ))}
        </ul>
      </section>
    </SiteShell>
  )
}
