import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { NAME_PAGE_CONTENT } from './name-generator-content'
import { generateGroupNames, generateNameSet, isSayable, NAME_GENERATORS, NAME_RULES } from './name-generators'
import { starterFromSearch } from './starter-sounds'

describe.each(NAME_GENERATORS.map(g => [g.slug, g] as const))('%s name generator', (_slug, gen) => {
  it('renders the same names for the same seed', () => {
    expect(generateNameSet(gen)).toEqual(generateNameSet(gen))
  })

  it('gives different names for a different seed', () => {
    const a = generateNameSet(gen, gen.seed).flatMap(s => s.names)
    const b = generateNameSet(gen, gen.seed + 1).flatMap(s => s.names)
    expect(a).not.toEqual(b)
  })

  it('fills every group with unique, readable names at many seeds', () => {
    for (let seed = 1; seed <= 25; seed++) {
      for (const { group, names } of generateNameSet(gen, seed * 7919)) {
        expect(names, `${group.id} at seed ${seed * 7919}`).toHaveLength(gen.perGroup)
        expect(new Set(names.map(n => n.toLowerCase())).size).toBe(names.length)
        for (const name of names) {
          expect(name.trim()).toBe(name)
          expect(name.charAt(0)).toBe(name.charAt(0).toUpperCase())
          if (group.maxName) expect(name.length).toBeLessThanOrEqual(group.maxName)
          expect(NAME_RULES.blocked.some(b => name.toLowerCase().includes(b)), name).toBe(false)
        }
      }
    }
  })

  it('shows at least 20 names on the page', () => {
    expect(generateNameSet(gen).flatMap(s => s.names).length).toBeGreaterThanOrEqual(20)
  })

  it('has written copy, and links only to pages that exist', () => {
    expect(NAME_PAGE_CONTENT[gen.slug]).toBeDefined()
    for (const r of gen.related) expect(NAME_GENERATORS.map(g => g.slug)).toContain(r)
    expect(gen.related).not.toContain(gen.slug)
  })
})

describe('name page copy', () => {
  it('gives every page its own title, description and opening paragraph', () => {
    const pages = Object.values(NAME_PAGE_CONTENT)
    for (const key of ['title', 'description', 'intro'] as const) {
      expect(new Set(pages.map(p => p[key])).size).toBe(pages.length)
    }
  })

  it('has no copy for a page that does not exist', () => {
    expect(Object.keys(NAME_PAGE_CONTENT).sort()).toEqual(NAME_GENERATORS.map(g => g.slug).sort())
  })

  it('lists every name page in llms.txt', () => {
    const llms = readFileSync(path.join(__dirname, '../../public/llms.txt'), 'utf8')
    for (const g of NAME_GENERATORS) expect(llms).toContain(`https://conlang.app/names/${g.slug})`)
  })
})

describe('isSayable', () => {
  it('rejects clusters a reader cannot say at the start or end', () => {
    expect(isSayable('kdar', 'aeiou')).toBe(false)
    expect(isSayable('darkt', 'aeiou')).toBe(false)
    expect(isSayable('thrak', 'aeiou')).toBe(false) // three consonant sounds at the start
  })

  it('counts digraphs like th and kh as one sound', () => {
    expect(isSayable('thorn', 'aeiou')).toBe(true)
    expect(isSayable('akhthar', 'aeiou')).toBe(true)
  })

  it('checks each part of a name split by a glottal stop', () => {
    expect(isSayable("qutl'xii", 'aeiou')).toBe(true)
    expect(isSayable("qa'kta", 'aeiou')).toBe(false)
  })

  it('treats y as a vowel only when asked to', () => {
    expect(isSayable('zyrx', 'aeiouy')).toBe(false)
    expect(isSayable('vyr', 'aeiou')).toBe(false)
    expect(isSayable('vyr', 'aeiouy')).toBe(true)
  })
})

describe('generateGroupNames', () => {
  it('returns as many names as asked for', () => {
    const gen = NAME_GENERATORS[0]
    expect(generateGroupNames(gen, gen.groups[0], 42, 3)).toHaveLength(3)
  })
})

describe('starterFromSearch', () => {
  it('opens an editor preset with its sounds', () => {
    const starter = starterFromSearch('?preset=orcish')
    expect(starter?.definition.phonology?.consonants).toContain('gh')
    expect(starter?.seed).toBeUndefined()
  })

  it('opens a name page with its tuned sounds, not the base preset', () => {
    const starter = starterFromSearch('?names=dwarf')
    const dwarf = NAME_GENERATORS.find(g => g.slug === 'dwarf')!
    expect(starter?.definition.phonology).toEqual(dwarf.definition.phonology)
    expect(starter?.definition.phonology?.consonants).toContain('br') // not in the Harsh preset
  })

  it('keeps a valid seed and drops one the editor cannot store', () => {
    expect(starterFromSearch('?preset=alien&seed=90210')?.seed).toBe(90210)
    expect(starterFromSearch('?preset=alien&seed=-4')?.seed).toBeUndefined()
    expect(starterFromSearch('?preset=alien&seed=3000000000')?.seed).toBeUndefined()
    expect(starterFromSearch('?preset=alien&seed=abc')?.seed).toBeUndefined()
  })

  it('ignores unknown presets and an empty query', () => {
    expect(starterFromSearch('?preset=klingon')).toBeNull()
    expect(starterFromSearch('?names=constructor')).toBeNull()
    expect(starterFromSearch('')).toBeNull()
  })
})
