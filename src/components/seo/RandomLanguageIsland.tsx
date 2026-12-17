'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Dices } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { sampleLanguage } from '@/lib/language-samples'
import { PHONOLOGY_PRESETS } from '@/lib/presets'
import { LanguageSampleView } from './LanguageSampleView'

// The first roll is fixed so the server HTML and the hydrated page match; Re-roll picks any preset and seed.
export function RandomLanguageIsland({ initial }: { initial: { presetId: string; seed: number } }) {
  const [roll, setRoll] = useState(initial)
  const sample = sampleLanguage(roll.presetId, roll.seed)

  const reroll = () => {
    const others = PHONOLOGY_PRESETS.filter(p => p.id !== roll.presetId)
    setRoll({
      presetId: others[Math.floor(Math.random() * others.length)].id,
      seed: Math.floor(Math.random() * 2147483647),
    })
  }

  return (
    <section aria-labelledby="roll-heading" className="space-y-6 rounded-lg border bg-card p-5" aria-live="polite">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h2 id="roll-heading" className="text-xl font-semibold tracking-tight">
            {sample.presetName} sounds, seed {sample.seed}
          </h2>
          <p className="text-sm text-muted-foreground">{sample.presetDescription}.</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={reroll}>
            <Dices />
            Re-roll
          </Button>
          <Button variant="outline" asChild>
            <Link href={`/?preset=${sample.presetId}&seed=${sample.seed}`}>Keep this one</Link>
          </Button>
        </div>
      </div>
      <LanguageSampleView sample={sample} />
    </section>
  )
}
