import { ArcWord } from '@/components/BrandMotifs'
import type { LanguageSample } from '@/lib/language-samples'
import { SoundInventory } from './SoundInventory'

/** One generated language: its sounds, words, names and phrases. Renders on the server or inside a client island. */
export function LanguageSampleView({ sample, showSounds = true }: { sample: LanguageSample; showSounds?: boolean }) {
  return (
    <div className="space-y-6">
      {showSounds && <SoundInventory definition={sample.definition} />}
      <div className="space-y-2">
        <h3 className="font-semibold">Words</h3>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-lg font-semibold tracking-tight">
          {sample.words.map(w => (
            <li key={w}>{w}</li>
          ))}
        </ul>
        {sample.words[0] && <ArcWord word={sample.words[0]} className="h-8 text-primary" />}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <h3 className="font-semibold">People</h3>
          <p>{sample.people.join(', ')}</p>
        </div>
        <div className="space-y-1">
          <h3 className="font-semibold">Places</h3>
          <p>{sample.places.join(', ')}</p>
        </div>
      </div>
      <div className="space-y-2">
        <h3 className="font-semibold">Phrases</h3>
        <ul className="divide-y rounded-lg border bg-card">
          {sample.phrases.map(p => (
            <li key={p.english} className="grid gap-1 px-4 py-2 sm:grid-cols-[minmax(0,12rem)_1fr] sm:gap-4">
              <span className="text-sm text-muted-foreground">{p.english}</span>
              <span className="font-semibold">{p.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
