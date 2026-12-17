import type { Metadata } from 'next'
import { cache } from 'react'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { eq, and, asc } from 'drizzle-orm'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { CopyLanguageButton } from '@/components/CopyLanguageButton'
import { ScriptPreview } from '@/components/ScriptPreview'
import { WritingSystem } from '@/lib/script'
import { generateWords, type LanguageDefinition } from '@/lib/generator'
import Link from 'next/link'
import { db } from '@/lib/db'
import { languages, lexiconEntries } from '@/lib/db/schema'
import { auth } from '@/lib/auth'
import { sanitizeGlyphSvg } from '@/lib/sanitize-svg'
import { AboutLine, ArcDivider, ArcWord, Phonemic, Wordmark } from '@/components/BrandMotifs'

// sampleWords isn't written by the editor today; without it, sample words come from the language's own seed.
type SharedDefinition = LanguageDefinition & { sampleWords?: string[] }

interface PageProps {
  params: Promise<{ slug: string }>
}

// One query per request, shared by generateMetadata and the page.
const getPublicLanguage = cache(async (slug: string) => {
  const [language] = await db
    .select()
    .from(languages)
    .where(and(eq(languages.slug, slug), eq(languages.isPublic, true)))
    .limit(1)
  return language
})

// Shared languages are noindex for now: most are early drafts. follow keeps links to the editor crawlable.
// The languages table has no description column, so the description is built from the language's sounds.
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const language = await getPublicLanguage(slug)
  if (!language) return { robots: { index: false, follow: true } }
  const definition = language.definition as SharedDefinition
  const consonants = definition.phonology?.consonants?.length ?? 0
  const vowels = definition.phonology?.vowels?.length ?? 0
  const title = `${language.name}: a constructed language made with Conlang`
  const description =
    consonants + vowels > 0
      ? `${language.name} is a constructed language with ${consonants} consonants and ${vowels} vowels. See its sounds, sample words and lexicon, and build on it in Conlang.`
      : `${language.name} is a constructed language made with Conlang, the free conlang maker.`
  const path = `/l/${slug}`
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: { index: false, follow: true },
    openGraph: { title, description, url: `https://conlang.app${path}`, siteName: 'Conlang', type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export default async function PublicLanguagePage({ params }: PageProps) {
  const { slug } = await params

  const language = await getPublicLanguage(slug)
  if (!language) notFound()
  const definition = language.definition as SharedDefinition

  const entries = await db
    .select()
    .from(lexiconEntries)
    .where(eq(lexiconEntries.languageId, language.id))
    .orderBy(asc(lexiconEntries.gloss))

  const session = await auth.api.getSession({ headers: await headers() })
  const user = session?.user ?? null
  const isOwner = user && language.userId === user.id

  const consonants = definition.phonology?.consonants ?? []
  const vowels = definition.phonology?.vowels ?? []
  const samples =
    definition.sampleWords?.map(w => ({ phonemic: w, orthographic: w })) ??
    (consonants.length && vowels.length
      ? generateWords(language.seed, 16, definition).filter(w => w.orthographic.length >= 3).slice(0, 6)
      : [])

  const writingSystem = definition.writingSystem as WritingSystem | undefined
  const safeWritingSystem: WritingSystem | null =
    writingSystem && (writingSystem.glyphs?.length ?? 0) > 0
      ? { ...writingSystem, glyphs: writingSystem.glyphs.map(g => ({ ...g, svg: sanitizeGlyphSvg(g.svg) })) }
      : null
  const dateFmt = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' })

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto flex min-h-screen max-w-3xl flex-col space-y-12 px-4 py-8">
        <nav className="flex items-center justify-between gap-4">
          <Link href="/" className="rounded-sm" aria-label="Conlang editor">
            <Wordmark />
          </Link>
          {!isOwner && (
            <div className="hidden sm:block">
              <CopyLanguageButton languageId={language.id} user={user} />
            </div>
          )}
        </nav>

        <header className="space-y-3">
          <h1 className="text-5xl font-semibold tracking-tight text-balance">{language.name}</h1>
          <p className="text-muted-foreground">
            <i>n.</i> a constructed language
            {consonants.length > 0 && (
              <>
                {' '}with {consonants.length} consonants and {vowels.length} vowels
              </>
            )}
            . Updated {dateFmt.format(language.updatedAt)}.
          </p>
        </header>

        {samples.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">Words</h2>
            <ul className="divide-y rounded-lg border bg-card">
              {samples.map((w, i) => (
                <li
                  key={`${w.phonemic}-${i}`}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-1.5 sm:grid-cols-[minmax(0,8rem)_minmax(0,1fr)_auto]"
                >
                  <Phonemic className="hidden text-sm text-muted-foreground sm:inline">{w.phonemic}</Phonemic>
                  <span className="text-lg font-semibold tracking-tight">{w.orthographic}</span>
                  {safeWritingSystem ? (
                    <ScriptPreview text={w.orthographic} writingSystem={safeWritingSystem} />
                  ) : (
                    <ArcWord word={w.orthographic} delay={i * 0.2} className="h-7 text-primary sm:h-9" />
                  )}
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground">
              {definition.sampleWords
                ? 'Sample words chosen by the author.'
                : `Generated from this language's sounds at seed ${language.seed}.`}{' '}
              {safeWritingSystem
                ? `Written in ${safeWritingSystem.name}.`
                : "The letters are Conlang's arc script, shown until the author draws one."}
            </p>
          </section>
        )}

        {consonants.length + vowels.length > 0 && (
          <section className="space-y-4 border-t pt-8">
            <h2 className="text-xl font-semibold tracking-tight">Sounds</h2>
            <dl className="grid gap-4 sm:grid-cols-[8rem_1fr]">
              <dt className="text-sm text-muted-foreground">Consonants</dt>
              <dd className="font-mono">
                <Phonemic>{consonants.join(' ')}</Phonemic>
              </dd>
              <dt className="text-sm text-muted-foreground">Vowels</dt>
              <dd className="font-mono">
                <Phonemic>{vowels.join(' ')}</Phonemic>
              </dd>
            </dl>
          </section>
        )}

        {safeWritingSystem && (
          <section className="space-y-4 border-t pt-8">
            <h2 className="text-xl font-semibold tracking-tight">
              {safeWritingSystem.name}{' '}
              <span className="text-base font-normal text-muted-foreground">{safeWritingSystem.glyphs.length} glyphs</span>
            </h2>
            <div className="grid grid-cols-6 gap-2 md:grid-cols-8 lg:grid-cols-10">
              {safeWritingSystem.glyphs.map((glyph) => (
                <div key={glyph.id} className="rounded-md border bg-card p-2 text-center" title={glyph.name}>
                  <div className="mx-auto h-8 w-8" dangerouslySetInnerHTML={{ __html: glyph.svg }} />
                  <div className="mt-1 font-mono text-xs text-muted-foreground">{glyph.name}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {entries.length > 0 && (
          <section className="space-y-4 border-t pt-8">
            <h2 className="text-xl font-semibold tracking-tight">
              Lexicon{' '}
              <span className="text-base font-normal text-muted-foreground">
                {entries.length} {entries.length === 1 ? 'entry' : 'entries'}
              </span>
            </h2>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Gloss</TableHead>
                  <TableHead>Part of speech</TableHead>
                  <TableHead>Phonemic</TableHead>
                  <TableHead>Written</TableHead>
                  <TableHead>Tags</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {entries.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell className="font-medium">{entry.gloss}</TableCell>
                    <TableCell className="italic text-muted-foreground">{entry.partOfSpeech || '–'}</TableCell>
                    <TableCell>{entry.phonemicForm ? <Phonemic>{entry.phonemicForm}</Phonemic> : '–'}</TableCell>
                    <TableCell className="font-semibold">{entry.orthographicForm || '–'}</TableCell>
                    <TableCell>
                      {entry.tags.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {entry.tags.map((tag, i) => (
                            <span key={i} className="rounded bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">{tag}</span>
                          ))}
                        </div>
                      ) : '–'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </section>
        )}

        {!isOwner && (
          <section className="flex flex-col items-start justify-between gap-4 border-t pt-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-semibold">Build on {language.name}</h2>
              <p className="text-sm text-muted-foreground">Copy it to your account and make it your own.</p>
            </div>
            <CopyLanguageButton languageId={language.id} user={user} />
          </section>
        )}

        <footer className="mt-auto space-y-6 pt-4">
          <ArcDivider />
          <AboutLine />
          <p className="font-mono text-xs text-muted-foreground">
            seed {language.seed} · generator {language.generatorVersion} · created {dateFmt.format(language.createdAt)}
          </p>
        </footer>
      </div>
    </div>
  )
}
