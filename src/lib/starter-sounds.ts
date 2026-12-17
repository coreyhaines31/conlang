import type { LanguageDefinition } from './generator'
import { getNameGenerator } from './name-generators'
import { PHONOLOGY_PRESETS } from './presets'

/**
 * The sounds a link to the editor asks for: ?preset=<preset id> or ?names=<name generator slug>,
 * with an optional ?seed=<n>. Returns null when the link asks for nothing the editor knows.
 */
export function starterFromSearch(search: string): { definition: LanguageDefinition; seed?: number } | null {
  const params = new URLSearchParams(search)
  const seedParam = Number(params.get('seed'))
  const seed = Number.isInteger(seedParam) && seedParam > 0 && seedParam < 2 ** 31 ? seedParam : undefined

  const preset = PHONOLOGY_PRESETS.find(p => p.id === params.get('preset'))
  if (preset) {
    return { definition: { phonology: preset.phonology, phonotactics: preset.phonotactics }, seed }
  }
  const names = getNameGenerator(params.get('names') ?? '')
  if (names) {
    const { phonology, phonotactics, generationStyle } = names.definition
    return { definition: { phonology, phonotactics, ...(generationStyle && { generationStyle }) }, seed }
  }
  return null
}
