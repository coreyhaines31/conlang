import type { CSSProperties, ReactNode } from 'react'
import { generateWords } from '@/lib/generator'
import { PHONOLOGY_PRESETS } from '@/lib/presets'
import { cn } from '@/lib/utils'

// Constructed Letter: the logo's four arcs are a construction kit. The mark, the loader, the
// arc script, the divider and the icons below are all drawn from the same strokes.
// See docs/brand/brand-strategy-and-creative-direction.md.

// The logo (public/conlang-icon.svg) as four centerline strokes, so they can be drawn in order.
const MARK_STROKES = ['M9 5A10 10 0 0 0 29 5', 'M0 14A10 10 0 0 1 0 34', 'M38 14A10 10 0 0 0 38 34', 'M9 43A10 10 0 0 1 29 43']

export function ConlangMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 38 48" fill="none" stroke="currentColor" strokeWidth={5} aria-hidden="true" className={cn('overflow-hidden', className)}>
      {MARK_STROKES.map(d => (
        <path key={d} d={d} pathLength={1} />
      ))}
    </svg>
  )
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-2', className)}>
      <ConlangMark className="h-6 w-auto" />
      <span className="text-lg font-semibold tracking-tight">Conlang</span>
      <span aria-hidden="true" className="mt-0.5 whitespace-nowrap text-xs text-muted-foreground">
        <Phonemic>ˈkɒn.læŋ</Phonemic>
      </span>
    </span>
  )
}

// Loading: the mark writes its four strokes in turn. Appears after 200ms so fast loads never flash it.
export function LoadingMark({ label, className }: { label: string; className?: string }) {
  return (
    <div role="status" className={cn('conlang-loading flex items-center gap-3 text-muted-foreground', className)}>
      <ConlangMark className="h-5 w-auto text-primary" />
      <span className="text-sm">{label}</span>
    </div>
  )
}

// A phonemic transcription, /like this/, with the slashes set back so the sound leads.
export function Phonemic({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn('font-mono', className)}>
      <span className="text-muted-foreground/60">/</span>
      {children}
      <span className="text-muted-foreground/60">/</span>
    </span>
  )
}

// ---- Arc script: every sound is written with strokes from the kit ----
// U cup, N cap, L left arc, R right arc, S stem, B bar; u and n are the small vowel arcs.
const KIT: Record<string, string> = {
  U: 'M3 4A7 7 0 0 0 17 4',
  N: 'M3 24A7 7 0 0 1 17 24',
  L: 'M3 6A8 8 0 0 1 3 22',
  R: 'M17 6A8 8 0 0 0 17 22',
  S: 'M10 2V26',
  B: 'M3 14H17',
  u: 'M5 9A5 5 0 0 0 15 9',
  n: 'M5 19A5 5 0 0 1 15 19',
}
// One distinct stroke set per sound. Unknown sounds are written as a bare stem.
const GLYPHS: Record<string, string> = {
  a: 'u', e: 'n', i: 'uS', o: 'L', u: 'R', ae: 'un', ai: 'uB', au: 'nB',
  s: 'UN', v: 'LR', r: 'RS', f: 'LS', w: 'UB', dh: 'NB', h: 'SB', n: 'NS', d: 'US', th: 'UL',
  m: 'NR', l: 'LB', ng: 'UR', nd: 'NL', y: 'RB',
  k: 'USB', g: 'NSB', t: 'LSR', p: 'ULR', b: 'NLR', z: 'UNS', x: 'UNB', sh: 'ULB', ch: 'URB', j: 'NLB', q: 'NRB',
}
const DIGRAPHS = Object.keys(GLYPHS).filter(k => k.length === 2)
const CELL = 24

function arcTokens(word: string): string[] {
  const tokens: string[] = []
  const w = word.toLowerCase()
  for (let i = 0; i < w.length; ) {
    const two = w.slice(i, i + 2)
    if (DIGRAPHS.includes(two)) {
      tokens.push(two)
      i += 2
    } else {
      tokens.push(w[i])
      i += 1
    }
  }
  return tokens
}

// The strokes for a word in the arc script: one {d, x} per stroke, in writing order, on a 24-unit cell.
export function arcGlyphs(word: string): { strokes: Array<{ d: string; x: number }>; width: number } {
  const tokens = arcTokens(word)
  const strokes = tokens.flatMap((t, i) => (GLYPHS[t] ?? 'S').split('').map(k => ({ d: KIT[k], x: i * CELL })))
  return { strokes, width: tokens.length * CELL }
}

// A word written in the arc script on a ruled baseline, drawn stroke by stroke. Decorative only.
export function ArcWord({ word, className, delay = 0 }: { word: string; className?: string; delay?: number }) {
  const { strokes, width } = arcGlyphs(word)
  return (
    <svg
      viewBox={`-2 -2 ${width} 32`}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      aria-hidden="true"
      className={cn('arc-write h-8 w-auto', className)}
    >
      <line x1={-2} y1={28} x2={width - 2} y2={28} strokeWidth={0.6} opacity={0.25} />
      {strokes.map(({ d, x }, i) => (
        <path
          key={i}
          d={d}
          pathLength={1}
          transform={`translate(${x} 0)`}
          style={{ '--arc-delay': `${delay + 0.07 * i}s` } as CSSProperties}
        />
      ))}
    </svg>
  )
}

// Section divider: cups and caps alternating along a baseline, like a line of handwriting.
export function ArcDivider({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={cn('h-[22px] w-full text-muted-foreground/70', className)}>
      <defs>
        <pattern id="conlang-arc-divider" width="36" height="22" patternUnits="userSpaceOnUse">
          <path d="M2 4A7 7 0 0 0 16 4M20 18A7 7 0 0 1 34 18" fill="none" stroke="currentColor" strokeWidth={1.5} />
        </pattern>
      </defs>
      <rect width="100%" height="21" fill="url(#conlang-arc-divider)" />
      <line x1="0" y1="21.5" x2="100%" y2="21.5" stroke="currentColor" strokeWidth={0.75} opacity={0.5} />
    </svg>
  )
}

// ---- Icons built from the same strokes (24 grid, 2px stroke, square ends) ----
function ArcIcon({ d, className }: { d: string[]; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" className={cn('size-4', className)}>
      {d.map(p => (
        <path key={p} d={p} />
      ))}
    </svg>
  )
}
export const SoundsIcon = ({ className }: { className?: string }) => (
  <ArcIcon className={className} d={['M5 9V15', 'M9 7A5 5 0 0 1 9 17', 'M13 4A8 8 0 0 1 13 20']} />
)
export const WordsIcon = ({ className }: { className?: string }) => (
  <ArcIcon className={className} d={['M7 4A5 5 0 0 0 17 4', 'M5 14H19', 'M5 19H14']} />
)
export const ScriptIcon = ({ className }: { className?: string }) => (
  <ArcIcon className={className} d={['M12 4V21', 'M5 8A7 7 0 0 0 19 8']} />
)
export const GrammarIcon = ({ className }: { className?: string }) => (
  <ArcIcon className={className} d={['M5 21A7 7 0 0 1 19 21', 'M12 3V14', 'M8 7H16']} />
)
export const StartIcon = ({ className }: { className?: string }) => (
  <ArcIcon className={className} d={['M4 9A8 8 0 0 0 20 9', 'M12 13V21']} />
)
// Tools: two slider rails, each with an arc for its knob.
export const ToolsIcon = ({ className }: { className?: string }) => (
  <ArcIcon className={className} d={['M4 6H20', 'M4 18H20', 'M5 6A3.5 3.5 0 0 0 12 6', 'M12 18A3.5 3.5 0 0 1 19 18']} />
)

// ---- The first-impression sample: real generator output, Elvish preset, seed 7 ----
const ELVISH = PHONOLOGY_PRESETS.find(p => p.id === 'elvish')!
export const SAMPLE_WORDS = generateWords(7, 12, { phonology: ELVISH.phonology, phonotactics: ELVISH.phonotactics })
  .filter(w => w.phonemic.length >= 4)
  .slice(0, 5)
export const SAMPLE_CONSONANTS = ELVISH.phonology.consonants.join(' ')
export const SAMPLE_VOWELS = ELVISH.phonology.vowels.slice(0, 5).join(' ')

// Understated about line, set like a dictionary entry.
const FAMILY_LINKS = [
  { href: 'https://benchtobot.com/', label: 'Bench to Bot' },
  { href: 'https://pokerbankrolltracker.com/', label: 'River' },
  { href: 'https://listadoapp.com/', label: 'Listado' },
  { href: 'https://citycontacts.app/', label: 'City Contacts' },
]

export function AboutLine({ className }: { className?: string }) {
  return (
    <footer className={cn('flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted-foreground', className)}>
      <ConlangMark className="h-4 w-auto shrink-0 text-foreground" />
      <span className="min-w-0 flex-1">
        <span className="font-semibold text-foreground">conlang</span> <Phonemic>ˈkɒn.læŋ</Phonemic> <i>n.</i> a language
        made on purpose. Free to build here, and yours to share.
      </span>
      <span>
        Made by{' '}
        <a
          href="https://corey.co"
          target="_blank"
          rel="noopener"
          className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-primary"
        >
          Corey
        </a>
      </span>
      {/* Corey's other apps & hobby projects + hub links. Plain followed links, same tab. */}
      <nav aria-label="More apps & hobby projects" className="flex basis-full flex-wrap gap-x-3 gap-y-1">
        <span className="font-semibold text-foreground">More apps &amp; hobby projects</span>
        {FAMILY_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="underline decoration-border underline-offset-4 transition-colors hover:decoration-primary"
          >
            {link.label}
          </a>
        ))}
      </nav>
      <span className="flex basis-full flex-wrap gap-x-3 gap-y-1">
        <a href="/about" className="underline decoration-border underline-offset-4 transition-colors hover:decoration-primary">
          About
        </a>
        <a href="https://corey.co/" className="underline decoration-border underline-offset-4 transition-colors hover:decoration-primary">
          Built by Corey Haines
        </a>
        <a
          href="https://corey.co/projects#apps-hobby-projects"
          className="underline decoration-border underline-offset-4 transition-colors hover:decoration-primary"
        >
          More of my projects
        </a>
      </span>
    </footer>
  )
}
