import { generateWords } from '@/lib/generator'
import { PHONOLOGY_PRESETS } from '@/lib/presets'
import { cn } from '@/lib/utils'

// The logo's four arcs as separate strokes, so loading states can write them one at a time.
const MARK_STROKES = [
  'M19 12.5c-4.1421 0-7.5-3.35786-7.5-7.5h-5c0 6.9036 5.5964 12.5 12.5 12.5s12.5-5.5964 12.5-12.5h-5c0 4.14214-3.3579 7.5-7.5 7.5z',
  'M7.5 24c0-4.1421-3.35786-7.5-7.5-7.5v-5c6.90356 0 12.5 5.5964 12.5 12.5s-5.59644 12.5-12.5 12.5v-5c4.14214 0 7.5-3.3579 7.5-7.5z',
  'M30.5 24c0-4.1421 3.3579-7.5 7.5-7.5v-5c-6.9036 0-12.5 5.5964-12.5 12.5s5.5964 12.5 12.5 12.5v-5c-4.1421 0-7.5-3.3579-7.5-7.5z',
  'M11.5 43c0-4.1421 3.3579-7.5 7.5-7.5s7.5 3.3579 7.5 7.5h5c0-6.9036-5.5964-12.5-12.5-12.5s-12.5 5.5964-12.5 12.5z',
]

export function ConlangMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 38 48" fill="currentColor" aria-hidden="true" className={className}>
      {MARK_STROKES.map(d => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

// A phonemic transcription, /like this/, with the slashes set back so the word leads.
export function Phonemic({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn('font-mono', className)}>
      <span className="text-muted-foreground/60">/</span>
      {children}
      <span className="text-muted-foreground/60">/</span>
    </span>
  )
}

// Loading: the mark's strokes are written in turn. Appears after a short delay so fast loads never flash it.
export function LoadingMark({ label, className }: { label: string; className?: string }) {
  return (
    <div role="status" className={cn('conlang-loading flex items-center gap-3 text-muted-foreground', className)}>
      <ConlangMark className="h-5 w-auto text-primary" />
      <span className="text-sm">{label}</span>
    </div>
  )
}

// Real generator output for the Elvish preset at seed 7, the same words as the link preview card.
const ELVISH = PHONOLOGY_PRESETS.find(p => p.id === 'elvish')!
const SAMPLE_WORDS = generateWords(7, 12, { phonology: ELVISH.phonology, phonotactics: ELVISH.phonotactics })
  .filter(w => w.phonemic.length >= 4)
  .slice(0, 4)
const SAMPLE_CONSONANTS = `${ELVISH.phonology.consonants.slice(0, 6).join(' ')} …`
const SAMPLE_VOWELS = `${ELVISH.phonology.vowels.slice(0, 5).join(' ')} …`

export function LanguageSample({ className }: { className?: string }) {
  return (
    <figure className={cn('text-sm', className)}>
      <div className="flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1">
        <Phonemic className="text-muted-foreground">{SAMPLE_CONSONANTS}</Phonemic>
        <span className="text-muted-foreground">+</span>
        <Phonemic className="text-muted-foreground">{SAMPLE_VOWELS}</Phonemic>
        <span className="text-muted-foreground" aria-hidden="true">→</span>
        <span className="sr-only">make words like</span>
        {SAMPLE_WORDS.map(w => (
          <Phonemic key={w.phonemic} className="text-foreground">
            {w.phonemic}
          </Phonemic>
        ))}
      </div>
      <figcaption className="mt-1.5 text-center text-xs text-muted-foreground">
        Sounds in, words out. Sample from the Elvish preset.
      </figcaption>
    </figure>
  )
}

// Understated about line, set like a dictionary entry.
export function AboutLine({ className }: { className?: string }) {
  return (
    <footer className={cn('text-center text-xs text-muted-foreground', className)}>
      <span className="font-medium text-foreground">conlang</span> <Phonemic>ˈkɒn.læŋ</Phonemic>{' '}
      <i>n.</i> a language made on purpose. Free to build here, and yours to share.
    </footer>
  )
}
