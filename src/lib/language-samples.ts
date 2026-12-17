import { generateNames, generateWords, type LanguageDefinition } from './generator'
import { PHRASE_PACKS } from './phrases'
import { PHONOLOGY_PRESETS } from './presets'

export function presetDefinition(id: string): LanguageDefinition {
  const preset = PHONOLOGY_PRESETS.find(p => p.id === id)
  if (!preset) throw new Error(`Unknown preset ${id}`)
  return { phonology: preset.phonology, phonotactics: preset.phonotactics }
}

// The same rule as the editor's Sample Phrases tab: a word the lexicon lacks is generated from the
// language seed plus the gloss's character codes and its position in the phrase.
function placeholderWord(definition: LanguageDefinition, seed: number, gloss: string, index: number): string {
  const glossSeed = seed + gloss.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) + index
  return generateWords(glossSeed, 1, definition)[0]?.orthographic ?? gloss
}

const ALL_PHRASES = PHRASE_PACKS.flatMap(p => p.phrases)

export interface LanguageSample {
  presetId: string
  presetName: string
  presetDescription: string
  seed: number
  definition: LanguageDefinition
  words: string[]
  people: string[]
  places: string[]
  phrases: Array<{ english: string; text: string }>
}

/** A small, deterministic look at what a preset produces at a seed: words, names and phrases. */
export function sampleLanguage(
  presetId: string,
  seed: number,
  { words = 12, names = 4, phraseIds = ['e1', 'e3', 'e15', 'f3', 'f10'] }: { words?: number; names?: number; phraseIds?: string[] } = {},
): LanguageSample {
  const preset = PHONOLOGY_PRESETS.find(p => p.id === presetId)!
  const definition = presetDefinition(presetId)
  const wordList = [...new Set(generateWords(seed, words * 4, definition).map(w => w.orthographic))]
    .filter(w => w.length >= 3)
    .slice(0, words)
  return {
    presetId,
    presetName: preset.name,
    presetDescription: preset.description,
    seed,
    definition,
    words: wordList,
    people: generateNames(seed, names, 'person', definition).map(n => n.orthographic),
    places: generateNames(seed + 7, names, 'place', definition).map(n => n.orthographic),
    phrases: phraseIds.map(id => {
      const phrase = ALL_PHRASES.find(p => p.id === id)!
      const text = phrase.gloss.map((g, i) => placeholderWord(definition, seed, g, i)).join(' ')
      return { english: phrase.english, text: text.charAt(0).toUpperCase() + text.slice(1) }
    }),
  }
}
