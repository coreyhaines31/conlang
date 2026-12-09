'use client'

import { useState } from 'react'
import { Language } from '@/lib/db/schema'
import { LanguageDefinition, generateWords } from '@/lib/generator'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { 
  Shuffle, 
  Star, 
  Lock, 
  Unlock,
  ArrowRight,
} from 'lucide-react'
import { PHONOLOGY_PRESETS } from '@/lib/presets'
import {
  AboutLine,
  ArcDivider,
  ArcWord,
  GrammarIcon,
  Phonemic,
  SAMPLE_CONSONANTS,
  SAMPLE_VOWELS,
  SAMPLE_WORDS,
  ScriptIcon,
  SoundsIcon,
  WordsIcon,
} from '@/components/BrandMotifs'

interface GeneratedWord {
  phonemic: string
  orthographic: string
  selected: boolean
  locked: boolean
  favorite: boolean
}

interface OverviewTabProps {
  language: Partial<Language>
  onUpdate: (lang: Partial<Language>) => void
  onAddToLexicon?: (words: Array<{ phonemic: string; orthographic: string }>) => void
  onNavigate?: (tab: string) => void
}

type ApproachType = 'quick' | 'custom' | null

export function OverviewTab({ language, onUpdate, onAddToLexicon, onNavigate }: OverviewTabProps) {
  const [wordCount, setWordCount] = useState(20)
  const [generatedWords, setGeneratedWords] = useState<GeneratedWord[]>([])
  const [generationSeed, setGenerationSeed] = useState(0)
  const [selectedApproach, setSelectedApproach] = useState<ApproachType>('quick')
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null)

  const definition = (language.definition || {}) as LanguageDefinition
  const hasPhonology = (definition.phonology?.consonants?.length ?? 0) > 0 || (definition.phonology?.vowels?.length ?? 0) > 0

  const handleApplyPreset = (presetId: string) => {
    const preset = PHONOLOGY_PRESETS.find(p => p.id === presetId)
    if (preset) {
      setSelectedPreset(presetId)
      const newDefinition = {
        ...definition,
        phonology: {
          consonants: preset.phonology.consonants,
          vowels: preset.phonology.vowels,
        },
        phonotactics: {
          syllableTemplates: preset.phonotactics.syllableTemplates.map(t => 
            typeof t === 'string' ? t : t.template
          ),
          forbiddenSequences: preset.phonotactics.forbiddenSequences,
        },
      }
      onUpdate({
        ...language,
        definition: newDefinition as unknown,
      })
    }
  }

  const randomizeSeed = () => {
    onUpdate({ ...language, seed: Math.floor(Math.random() * 2147483647) })
  }

  const handleGenerate = () => {
    const seed = language.seed || Date.now()
    const newSeed = generationSeed + 1
    setGenerationSeed(newSeed)
    
    const lockedWords = generatedWords.filter(w => w.locked)
    const newWordsNeeded = wordCount - lockedWords.length
    
    if (newWordsNeeded > 0) {
      const words = generateWords(
        seed + newSeed,
        newWordsNeeded,
        definition
      )
      
      const newWords = words.map(w => ({ 
        ...w, 
        selected: false, 
        locked: false, 
        favorite: false 
      }))
      
      setGeneratedWords([...lockedWords, ...newWords])
    } else {
      setGeneratedWords(lockedWords.slice(0, wordCount))
    }
  }

  const toggleWordSelection = (index: number) => {
    setGeneratedWords(prev =>
      prev.map((w, i) => (i === index ? { ...w, selected: !w.selected } : w))
    )
  }

  const toggleWordLock = (index: number, e: React.MouseEvent) => {
    e.stopPropagation()
    setGeneratedWords(prev =>
      prev.map((w, i) => (i === index ? { ...w, locked: !w.locked } : w))
    )
  }

  const toggleWordFavorite = (index: number, e: React.MouseEvent) => {
    e.stopPropagation()
    setGeneratedWords(prev =>
      prev.map((w, i) => (i === index ? { ...w, favorite: !w.favorite } : w))
    )
  }

  const selectAll = () => {
    setGeneratedWords(prev => prev.map(w => ({ ...w, selected: true })))
  }

  const selectNone = () => {
    setGeneratedWords(prev => prev.map(w => ({ ...w, selected: false })))
  }

  const selectFavorites = () => {
    setGeneratedWords(prev => prev.map(w => ({ ...w, selected: w.favorite })))
  }

  const handleAddToLexicon = () => {
    const selected = generatedWords.filter(w => w.selected)
    if (selected.length > 0 && onAddToLexicon) {
      onAddToLexicon(selected.map(w => ({ phonemic: w.phonemic, orthographic: w.orthographic })))
      setGeneratedWords(prev => prev.filter(w => !w.selected || w.locked).map(w => ({ ...w, selected: false })))
    }
  }

  const selectedCount = generatedWords.filter(w => w.selected).length
  const favoriteCount = generatedWords.filter(w => w.favorite).length

  // If language has phonology defined, show the word generation interface
  // (name is optional - user can add it later)
  if (hasPhonology) {
    return (
      <div className="space-y-6">
        <p className="font-mono text-sm text-muted-foreground">
          {definition.phonology?.consonants?.length || 0} consonants · {definition.phonology?.vowels?.length || 0} vowels ·{' '}
          {definition.phonotactics?.syllableTemplates?.length || 0} syllable shapes
        </p>

        {/* Word Generation */}
        <Card>
          <CardHeader>
            <CardTitle>Generate words</CardTitle>
            <CardDescription>Create words using your language&apos;s sound system</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <Label htmlFor="wordCount">Generate</Label>
                <Input
                  id="wordCount"
                  type="number"
                  min={1}
                  max={100}
                  value={wordCount}
                  onChange={(e) => setWordCount(Math.min(100, Math.max(1, parseInt(e.target.value) || 1)))}
                  className="w-20"
                />
                <span className="text-sm text-muted-foreground">words</span>
              </div>
              <Button onClick={handleGenerate} className="shrink-0">
                <WordsIcon className="h-4 w-4" />
                Generate
              </Button>
            </div>

            {generatedWords.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <Label>Generated Words ({generatedWords.length})</Label>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Button variant="ghost" size="sm" onClick={selectAll}>
                      Select All
                    </Button>
                    <Button variant="ghost" size="sm" onClick={selectNone}>
                      Select None
                    </Button>
                    {favoriteCount > 0 && (
                      <Button variant="ghost" size="sm" onClick={selectFavorites}>
                        Select <Star className="h-3 w-3 mx-1 fill-current" /> ({favoriteCount})
                      </Button>
                    )}
                    {onAddToLexicon && selectedCount > 0 && (
                      <Button size="sm" onClick={handleAddToLexicon}>
                        Add {selectedCount} to Lexicon
                      </Button>
                    )}
                  </div>
                </div>
                
                <div className="border rounded-md divide-y max-h-96 overflow-y-auto">
                  {generatedWords.map((word, i) => (
                    <div
                      key={i}
                      className={`flex items-center gap-3 px-3 py-2 hover:bg-secondary/50 cursor-pointer ${
                        word.selected ? 'bg-secondary' : ''
                      }`}
                      onClick={() => toggleWordSelection(i)}
                    >
                      <Checkbox
                        checked={word.selected}
                        onCheckedChange={() => toggleWordSelection(i)}
                      />
                      <div className="flex-1 grid grid-cols-2 gap-4">
                        <div>
                          <span className="text-xs text-muted-foreground block">Phonemic</span>
                          <Phonemic>{word.phonemic}</Phonemic>
                        </div>
                        <div>
                          <span className="text-xs text-muted-foreground block">Written</span>
                          <span className="font-semibold">{word.orthographic}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={(e) => toggleWordFavorite(i, e)}
                          className={`p-1 rounded hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            word.favorite ? 'text-primary' : 'text-muted-foreground'
                          }`}
                          aria-label={word.favorite ? 'Remove from favorites' : 'Add to favorites'}
                          aria-pressed={word.favorite}
                        >
                          <Star className={`h-4 w-4 ${word.favorite ? 'fill-current' : ''}`} aria-hidden="true" />
                        </button>
                        <button
                          onClick={(e) => toggleWordLock(i, e)}
                          className={`p-1 rounded hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            word.locked ? 'text-primary' : 'text-muted-foreground'
                          }`}
                          aria-label={word.locked ? 'Unlock word' : 'Lock word (keep on regenerate)'}
                          aria-pressed={word.locked}
                        >
                          {word.locked ? <Lock className="h-4 w-4" aria-hidden="true" /> : <Unlock className="h-4 w-4" aria-hidden="true" />}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card>
          <CardHeader>
            <CardTitle>Continue building</CardTitle>
            <CardDescription>Explore more features to flesh out your language</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-3">
              <Button 
                variant="outline" 
                className="justify-start h-auto py-3 overflow-hidden w-full"
                onClick={() => onNavigate?.('phonology')}
              >
                <SoundsIcon className="h-5 w-5 text-muted-foreground shrink-0" />
                <div className="text-left min-w-0">
                  <div className="font-medium">Sound System</div>
                  <div className="text-xs text-muted-foreground truncate">Refine phonology</div>
                </div>
              </Button>
              <Button 
                variant="outline" 
                className="justify-start h-auto py-3 overflow-hidden w-full"
                onClick={() => onNavigate?.('lexicon')}
              >
                <WordsIcon className="h-5 w-5 text-muted-foreground shrink-0" />
                <div className="text-left min-w-0">
                  <div className="font-medium">Vocabulary</div>
                  <div className="text-xs text-muted-foreground truncate">Build your lexicon</div>
                </div>
              </Button>
              <Button 
                variant="outline" 
                className="justify-start h-auto py-3 overflow-hidden w-full"
                onClick={() => onNavigate?.('script')}
              >
                <ScriptIcon className="h-5 w-5 text-muted-foreground shrink-0" />
                <div className="text-left min-w-0">
                  <div className="font-medium">Writing System</div>
                  <div className="text-xs text-muted-foreground truncate">Create custom glyphs</div>
                </div>
              </Button>
              <Button 
                variant="outline" 
                className="justify-start h-auto py-3 overflow-hidden w-full"
                onClick={() => onNavigate?.('grammar')}
              >
                <GrammarIcon className="h-5 w-5 text-muted-foreground shrink-0" />
                <div className="text-left min-w-0">
                  <div className="font-medium">Grammar</div>
                  <div className="text-xs text-muted-foreground truncate">Morphology & syntax</div>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Advanced Settings */}
        <details className="group">
          <summary className="flex items-center gap-2 cursor-pointer text-sm text-muted-foreground hover:text-foreground">
            <span className="group-open:rotate-90 transition-transform">▶</span>
            Advanced Settings
          </summary>
          <Card className="mt-3">
            <CardContent className="pt-4 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Generation Seed</Label>
                  <Button variant="outline" size="sm" onClick={randomizeSeed}>
                    <Shuffle className="h-4 w-4 mr-1" /> Randomize
                  </Button>
                </div>
                <Input
                  type="number"
                  value={language.seed || 0}
                  onChange={(e) =>
                    onUpdate({ ...language, seed: parseInt(e.target.value) || 0 })
                  }
                  className="font-mono text-sm"
                />
                <p className="text-xs text-muted-foreground">
                  Same seed = same generated words. Share this to let others reproduce your results.
                </p>
              </div>
            </CardContent>
          </Card>
        </details>
      </div>
    )
  }

  // Onboarding: the first thing a new visitor sees at conlang.app, so it shows the product working.
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col space-y-12 pb-4 xl:grid xl:max-w-none xl:grid-cols-2 xl:grid-rows-[1fr_auto] xl:gap-x-16 xl:gap-y-10 xl:space-y-0">
      <div className="space-y-12 xl:space-y-10">
      <header className="space-y-3 pt-4">
        <h1 className="max-w-[22ch] text-3xl font-semibold sm:text-4xl tracking-tight text-balance">
          Every language starts with a handful of sounds.
        </h1>
        <p className="max-w-[50ch] text-lg text-muted-foreground">
          Pick them, and Conlang makes words from them. Nothing to sign up for: drafts stay in this browser.
        </p>
      </header>

      <figure className="space-y-3">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-muted-foreground">
          <Phonemic className="text-foreground">{SAMPLE_CONSONANTS}</Phonemic>
          <span>+</span>
          <Phonemic className="text-foreground">{SAMPLE_VOWELS} …</Phonemic>
          <span aria-hidden="true">→</span>
          <span className="sr-only">make words like</span>
        </div>
        <ul className="divide-y rounded-lg border bg-card">
          {SAMPLE_WORDS.map((w, i) => (
            <li key={w.phonemic} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-1.5 sm:grid-cols-[minmax(0,8rem)_minmax(0,1fr)_auto]">
              <Phonemic className="hidden text-sm text-muted-foreground sm:inline">{w.phonemic}</Phonemic>
              <span className="text-lg font-semibold tracking-tight">{w.orthographic}</span>
              <ArcWord word={w.orthographic} delay={0.15 + i * 0.25} className="h-7 text-primary sm:h-9" />
            </li>
          ))}
        </ul>
        <figcaption className="text-xs text-muted-foreground">
          Real output from the Elvish preset at seed 7. The letters are drawn from the logo&apos;s four arcs.
        </figcaption>
      </figure>
      </div>

      <div className="space-y-12 xl:space-y-10 xl:pt-6">
      <section className="space-y-3 border-t pt-8 xl:border-t-0 xl:pt-0">
        <h2 id="onboarding-name" className="text-xl font-semibold tracking-tight">
          <span aria-hidden="true" className="mr-3 font-mono text-base font-normal text-muted-foreground">1</span>Name your language
        </h2>
        <Input
          type="text"
          value={language.name || ''}
          onChange={(e) => onUpdate({ ...language, name: e.target.value })}
          placeholder="e.g., Eldarin, Klingon, Dothraki..."
          aria-labelledby="onboarding-name"
          className="h-11 text-lg"
        />
        <p className="text-sm text-muted-foreground">Optional. You can change it any time.</p>
      </section>

      <section className="space-y-4 border-t pt-8">
        <h2 className="text-xl font-semibold tracking-tight">
          <span aria-hidden="true" className="mr-3 font-mono text-base font-normal text-muted-foreground">2</span>Choose its sounds
        </h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {([
            ['quick', 'Quick start', 'Start from a preset sound style and generate words right away.'],
            ['custom', 'Full control', 'Pick every consonant, vowel and syllable shape yourself.'],
          ] as const).map(([id, title, body]) => (
            <button
              key={id}
              type="button"
              aria-pressed={selectedApproach === id}
              onClick={() => setSelectedApproach(id)}
              className={`rounded-md border px-4 py-3 text-left transition-colors hover:bg-muted ${
                selectedApproach === id ? 'border-primary bg-secondary text-secondary-foreground hover:bg-secondary' : 'border-input'
              }`}
            >
              <div className="font-medium">{title}</div>
              <div className={`text-sm ${selectedApproach === id ? '' : 'text-muted-foreground'}`}>{body}</div>
            </button>
          ))}
        </div>

        {selectedApproach === 'quick' && (
          <div className="space-y-2 pt-2">
            <Label>Sound style</Label>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-4 xl:grid-cols-2">
              {PHONOLOGY_PRESETS.map(preset => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleApplyPreset(preset.id)}
                  className={`rounded-md border px-3 py-2.5 text-left transition-colors hover:bg-muted ${
                    selectedPreset === preset.id ? 'border-primary bg-secondary text-secondary-foreground' : 'border-input'
                  }`}
                >
                  <div className="text-sm font-medium">{preset.name}</div>
                  <div className="line-clamp-2 text-xs text-muted-foreground">{preset.description}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {selectedApproach === 'custom' && (
          <div className="space-y-3 pt-2">
            <p className="text-sm text-muted-foreground">Define your consonants and vowels in the sound system.</p>
            <Button variant="outline" onClick={() => onNavigate?.('phonology')}>
              <SoundsIcon className="h-4 w-4" />
              Go to sound system
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </section>
      </div>

      <div className="mt-auto space-y-6 pt-4 xl:col-span-2">
        <ArcDivider />
        <AboutLine />
      </div>
    </div>
  )
}
