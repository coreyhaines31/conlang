'use client'

import { useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { generateNameSet, getNameGenerator } from '@/lib/name-generators'

// The name lists and the Generate more button. The first render uses the page's fixed seed, so the
// server HTML and the hydrated page show the same names; each click picks a new seed.
export function NameGeneratorIsland({ slug }: { slug: string }) {
  const gen = getNameGenerator(slug)!
  const [seed, setSeed] = useState(gen.seed)
  const sets = generateNameSet(gen, seed)

  return (
    <section aria-labelledby="names-heading" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="names-heading" className="text-xl font-semibold tracking-tight">
          {gen.label}
        </h2>
        <Button onClick={() => setSeed(Math.floor(Math.random() * 2147483647))}>
          <RefreshCw />
          Generate more
        </Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2" aria-live="polite">
        {sets.map(({ group, names }) => (
          <div key={group.id} className="space-y-2 rounded-lg border bg-card p-4">
            <h3 className="font-semibold">{group.label}</h3>
            <p className="text-xs text-muted-foreground">{group.pattern}</p>
            <ul className={`grid gap-x-4 gap-y-1 pt-1 ${(group.maxName ?? 0) > 12 ? 'grid-cols-1' : 'grid-cols-2'}`}>
              {names.map(name => (
                <li key={name} className="text-lg font-semibold tracking-tight">
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="font-mono text-xs text-muted-foreground">seed {seed}</p>
    </section>
  )
}
