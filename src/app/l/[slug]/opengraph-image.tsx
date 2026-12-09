import { ImageResponse } from 'next/og'
import { and, eq } from 'drizzle-orm'
import { db } from '@/lib/db'
import { languages } from '@/lib/db/schema'
import { generateWords, type LanguageDefinition } from '@/lib/generator'
import { arcGlyphs } from '@/components/BrandMotifs'

export const alt = 'A constructed language on Conlang'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const PAPER = '#FAF8F5'
const INK = '#1F1B18'
const INK2 = '#5F5650'
const UMBER = '#644A40'
const RULE = '#E4DED7'
const MARK = ['M9 5A10 10 0 0 0 29 5', 'M0 14A10 10 0 0 1 0 34', 'M38 14A10 10 0 0 0 38 34', 'M9 43A10 10 0 0 1 29 43']

// The language's name as a headword, its sounds, and three of its words written in the arc script.
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [language] = await db
    .select()
    .from(languages)
    .where(and(eq(languages.slug, slug), eq(languages.isPublic, true)))
    .limit(1)

  const definition = (language?.definition ?? {}) as LanguageDefinition & { sampleWords?: string[] }
  const consonants = definition.phonology?.consonants ?? []
  const vowels = definition.phonology?.vowels ?? []
  const words = (
    definition.sampleWords ??
    (language && consonants.length && vowels.length
      ? generateWords(language.seed, 12, definition).map(w => w.orthographic)
      : [])
  )
    .filter(w => w.length >= 4 && w.length <= 9)
    .slice(0, 3)

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: PAPER, color: INK, padding: '64px 80px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 30, fontWeight: 600 }}>
          <svg width="27" height="34" viewBox="0 0 38 48" fill="none" stroke={INK} strokeWidth="5">
            {MARK.map(d => <path key={d} d={d} />)}
          </svg>
          Conlang
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1 }}>{language?.name || 'Untitled language'}</div>
          <div style={{ fontSize: 30, color: INK2, marginTop: 18 }}>
            {consonants.length
              ? `/${consonants.slice(0, 10).join(' ')}/ + /${vowels.slice(0, 6).join(' ')}/`
              : 'a language made on purpose'}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 56, alignItems: 'flex-end', borderTop: `2px solid ${RULE}`, paddingTop: 28 }}>
          {words.map(w => {
            const { strokes, width } = arcGlyphs(w)
            return (
              <div key={w} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <svg width={width * 2.2} height={70} viewBox={`-2 -2 ${width} 32`} fill="none" stroke={UMBER} strokeWidth="2.4" strokeLinecap="round">
                  {strokes.map(({ d, x }, i) => <path key={i} d={d} transform={`translate(${x} 0)`} />)}
                </svg>
                <div style={{ fontSize: 28, fontWeight: 600 }}>{w}</div>
              </div>
            )
          })}
          <div style={{ marginLeft: 'auto', fontSize: 24, color: INK2 }}>{`conlang.app/l/${slug}`}</div>
        </div>
      </div>
    ),
    size
  )
}
