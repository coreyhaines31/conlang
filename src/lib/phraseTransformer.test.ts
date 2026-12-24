import { describe, it, expect, vi } from 'vitest'
import {
  transformPhrase,
  transformSimplePhrase,
  TransformedWord,
} from './phraseTransformer'
import { LanguageDefinition } from './generator'
import { GrammaticalPhrase } from './phrases'
import { LexiconEntry } from './db/schema'

// Mock generate function that creates predictable output
const mockGenerateWord = (gloss: string) => ({
  phonemic: `gen-${gloss}`,
  orthographic: `gen-${gloss}`,
})

describe('transformPhrase', () => {
  const basicDefinition: LanguageDefinition = {
    phonology: { consonants: ['t'], vowels: ['a'] },
    phonotactics: { syllableTemplates: [{ template: 'CV', weight: 1 }], forbiddenSequences: [] },
    orthography: { mappings: {} },
    morphology: {
      affixes: [
        { id: 'plural', type: 'suffix', form: '-s', category: 'number', value: 'plural', appliesTo: ['noun'], priority: 10 },
        { id: 'past', type: 'suffix', form: '-ed', category: 'tense', value: 'past', appliesTo: ['verb'], priority: 20 },
      ],
      compoundRules: [],
      syntax: {
        wordOrder: 'SVO',
        adjectivePosition: 'before',
        adpositionType: 'preposition',
        genderSystem: 'none',
        hasArticles: true,
        definitenessMarking: 'article',
        pluralMarking: 'suffix',
        possessionMarking: 'affix',
        tenseMarking: 'suffix',
        questionFormation: 'intonation',
        negationPosition: 'before-verb',
      },
    },
  }

  const testLexicon: LexiconEntry[] = [
    {
      id: '1',
      languageId: 'test',
      gloss: 'cat',
      phonemicForm: 'kata',
      orthographicForm: 'kata',
      partOfSpeech: 'noun',
      tags: [],
      notes: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '2',
      languageId: 'test',
      gloss: 'see',
      phonemicForm: 'mira',
      orthographicForm: 'mira',
      partOfSpeech: 'verb',
      tags: [],
      notes: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]

  it('transforms a simple SVO phrase', () => {
    const phrase: GrammaticalPhrase = {
      id: 'test',
      english: 'The cat sees',
      category: 'test',
      structure: [
        { gloss: 'cat', role: 'S' },
        { gloss: 'see', role: 'V' },
      ],
    }

    const result = transformPhrase(phrase, basicDefinition, testLexicon, mockGenerateWord)

    expect(result.words).toHaveLength(2)
    expect(result.words[0].baseForm).toBe('kata')
    expect(result.words[0].isFromLexicon).toBe(true)
    expect(result.words[1].baseForm).toBe('mira')
  })

  it('applies plural suffix to nouns', () => {
    const phrase: GrammaticalPhrase = {
      id: 'test',
      english: 'The cats',
      category: 'test',
      structure: [
        { gloss: 'cat', role: 'S', number: 'plural' },
      ],
    }

    const result = transformPhrase(phrase, basicDefinition, testLexicon, mockGenerateWord)

    expect(result.words[0].transformed).toBe('katas')
    expect(result.words[0].affixesApplied).toContain('suffix:-s')
  })

  it('applies past tense suffix to verbs', () => {
    const phrase: GrammaticalPhrase = {
      id: 'test',
      english: 'saw',
      category: 'test',
      structure: [
        { gloss: 'see', role: 'V', tense: 'past' },
      ],
    }

    const result = transformPhrase(phrase, basicDefinition, testLexicon, mockGenerateWord)

    expect(result.words[0].transformed).toBe('miraed')
    expect(result.words[0].affixesApplied).toContain('suffix:-ed')
  })

  it('generates placeholder for unknown words', () => {
    const phrase: GrammaticalPhrase = {
      id: 'test',
      english: 'The dog',
      category: 'test',
      structure: [
        { gloss: 'dog', role: 'S' },
      ],
    }

    const result = transformPhrase(phrase, basicDefinition, testLexicon, mockGenerateWord)

    expect(result.words[0].baseForm).toBe('gen-dog')
    expect(result.words[0].isFromLexicon).toBe(false)
  })

  it('handles SOV word order', () => {
    const sovDefinition: LanguageDefinition = {
      ...basicDefinition,
      morphology: {
        ...basicDefinition.morphology!,
        syntax: {
          ...basicDefinition.morphology!.syntax,
          wordOrder: 'SOV',
        },
      },
    }

    const phrase: GrammaticalPhrase = {
      id: 'test',
      english: 'Cat sees dog',
      category: 'test',
      structure: [
        { gloss: 'cat', role: 'S' },
        { gloss: 'see', role: 'V' },
        { gloss: 'dog', role: 'O' },
      ],
    }

    const result = transformPhrase(phrase, sovDefinition, testLexicon, mockGenerateWord)

    // SOV: Subject Object Verb
    expect(result.reordered[0]).toBe('kata')     // Subject
    expect(result.reordered[1]).toBe('gen-dog')  // Object
    expect(result.reordered[2]).toBe('mira')     // Verb
  })

  it('handles VSO word order', () => {
    const vsoDefinition: LanguageDefinition = {
      ...basicDefinition,
      morphology: {
        ...basicDefinition.morphology!,
        syntax: {
          ...basicDefinition.morphology!.syntax,
          wordOrder: 'VSO',
        },
      },
    }

    const phrase: GrammaticalPhrase = {
      id: 'test',
      english: 'Cat sees dog',
      category: 'test',
      structure: [
        { gloss: 'cat', role: 'S' },
        { gloss: 'see', role: 'V' },
        { gloss: 'dog', role: 'O' },
      ],
    }

    const result = transformPhrase(phrase, vsoDefinition, testLexicon, mockGenerateWord)

    // VSO: Verb Subject Object
    expect(result.reordered[0]).toBe('mira')     // Verb
    expect(result.reordered[1]).toBe('kata')     // Subject
    expect(result.reordered[2]).toBe('gen-dog')  // Object
  })

  it('handles empty phrase', () => {
    const phrase: GrammaticalPhrase = {
      id: 'test',
      english: '',
      category: 'test',
      structure: [],
    }

    const result = transformPhrase(phrase, basicDefinition, testLexicon, mockGenerateWord)

    expect(result.words).toHaveLength(0)
    expect(result.finalPhonemic).toBe('')
  })

  it('positions adjectives before noun by default', () => {
    const phrase: GrammaticalPhrase = {
      id: 'test',
      english: 'big cat',
      category: 'test',
      structure: [
        { gloss: 'big', role: 'ADJ' },
        { gloss: 'cat', role: 'S' },
      ],
    }

    const result = transformPhrase(phrase, basicDefinition, testLexicon, mockGenerateWord)

    // With adjectivePosition: 'before', adjective comes first
    expect(result.reordered[0]).toBe('gen-big')
    expect(result.reordered[1]).toBe('kata')
  })

  it('positions adjectives after noun when configured', () => {
    const afterDefinition: LanguageDefinition = {
      ...basicDefinition,
      morphology: {
        ...basicDefinition.morphology!,
        syntax: {
          ...basicDefinition.morphology!.syntax,
          adjectivePosition: 'after',
        },
      },
    }

    const phrase: GrammaticalPhrase = {
      id: 'test',
      english: 'cat big',
      category: 'test',
      structure: [
        { gloss: 'big', role: 'ADJ' },
        { gloss: 'cat', role: 'S' },
      ],
    }

    const result = transformPhrase(phrase, afterDefinition, testLexicon, mockGenerateWord)

    // With adjectivePosition: 'after', noun comes first
    expect(result.reordered[0]).toBe('kata')
    expect(result.reordered[1]).toBe('gen-big')
  })

  describe('orthographic forms', () => {
    // Mapping ʃ→sh and k→c, so a spelling that was re-mapped, or derived from
    // the phonemic form, differs from the lexicon spelling.
    const orthoDefinition: LanguageDefinition = {
      ...basicDefinition,
      orthography: { mappings: { 'ʃ': 'sh', k: 'c' } },
      morphology: {
        ...basicDefinition.morphology!,
        affixes: [
          { id: 'plural', type: 'suffix', form: '-ʃu', category: 'number', value: 'plural', appliesTo: ['noun'], priority: 10 },
          { id: 'past', type: 'prefix', form: 'ka-', category: 'tense', value: 'past', appliesTo: ['verb'], priority: 20 },
        ],
      },
    }

    const entry = (id: string, gloss: string, phonemicForm: string, orthographicForm: string | null): LexiconEntry => ({
      id,
      languageId: 'test',
      gloss,
      phonemicForm,
      orthographicForm,
      partOfSpeech: null,
      tags: [],
      notes: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    })

    const orthoLexicon: LexiconEntry[] = [
      entry('1', 'fish', 'ʃika', 'xika'),
      entry('2', 'swim', 'ʃomo', 'zhomo'),
      entry('3', 'stone', 'kaʃ', ''),
      entry('4', 'tree', '', 'arbo'),
    ]

    const phraseOf = (...structure: GrammaticalPhrase['structure']): GrammaticalPhrase => ({
      id: 'test',
      english: 'test',
      category: 'test',
      structure,
    })

    it('uses the lexicon orthographic form verbatim when no affixes apply', () => {
      const result = transformPhrase(phraseOf({ gloss: 'fish', role: 'S' }), orthoDefinition, orthoLexicon, mockGenerateWord)

      expect(result.words[0].transformed).toBe('ʃika')
      expect(result.words[0].orthographic).toBe('xika')
      expect(result.finalPhonemic).toBe('ʃika')
      expect(result.finalOrthographic).toBe('xika')
    })

    it('attaches the spelled affix to the lexicon orthographic form', () => {
      const result = transformPhrase(
        phraseOf({ gloss: 'fish', role: 'S', number: 'plural' }, { gloss: 'swim', role: 'V', tense: 'past' }),
        orthoDefinition,
        orthoLexicon,
        mockGenerateWord
      )

      expect(result.words[0].transformed).toBe('ʃikaʃu')
      expect(result.words[0].orthographic).toBe('xikashu')
      expect(result.words[1].transformed).toBe('kaʃomo')
      expect(result.words[1].orthographic).toBe('cazhomo')
      expect(result.finalOrthographic).toBe('xikashu cazhomo')
    })

    it('derives the spelling from the affixed phonemic form when orthographicForm is empty', () => {
      const result = transformPhrase(
        phraseOf({ gloss: 'stone', role: 'S' }, { gloss: 'stone', role: 'O', number: 'plural' }),
        orthoDefinition,
        orthoLexicon,
        mockGenerateWord
      )

      expect(result.words[0].orthographic).toBe('cash')
      expect(result.words[1].transformed).toBe('kaʃʃu')
      expect(result.words[1].orthographic).toBe('cashshu')
    })

    it('uses an entry that has only an orthographic form', () => {
      const result = transformPhrase(phraseOf({ gloss: 'tree', role: 'S' }), orthoDefinition, orthoLexicon, mockGenerateWord)

      expect(result.words[0].isFromLexicon).toBe(true)
      expect(result.words[0].orthographic).toBe('arbo')
    })

    it('keeps each word in reorderedWords when two words share a spelling', () => {
      const homographs = [entry('5', 'cat', 'mau', 'mo'), entry('6', 'see', 'moo', 'mo')]
      const result = transformPhrase(
        phraseOf({ gloss: 'cat', role: 'S' }, { gloss: 'see', role: 'V' }),
        { ...orthoDefinition, morphology: { ...orthoDefinition.morphology!, syntax: { ...orthoDefinition.morphology!.syntax, wordOrder: 'VSO' } } },
        homographs,
        mockGenerateWord
      )

      expect(result.reordered).toEqual(['mo', 'mo'])
      expect(result.reorderedWords.map(w => w.transformed)).toEqual(['moo', 'mau'])
      expect(result.finalPhonemic).toBe('moo mau')
    })
  })
})

describe('transformSimplePhrase', () => {
  const basicDefinition: LanguageDefinition = {
    phonology: { consonants: ['t'], vowels: ['a'] },
    phonotactics: { syllableTemplates: [{ template: 'CV', weight: 1 }], forbiddenSequences: [] },
    orthography: { mappings: { k: 'c' } },
  }

  const testLexicon: LexiconEntry[] = [
    {
      id: '1',
      languageId: 'test',
      gloss: 'hello',
      phonemicForm: 'kota',
      orthographicForm: 'cota',
      partOfSpeech: null,
      tags: [],
      notes: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '2',
      languageId: 'test',
      gloss: 'world',
      phonemicForm: 'pako',
      orthographicForm: null,
      partOfSpeech: null,
      tags: [],
      notes: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]

  it('uses lexicon entries when available', () => {
    const result = transformSimplePhrase(
      ['hello'],
      basicDefinition,
      testLexicon,
      mockGenerateWord
    )

    expect(result.phonemic).toBe('kota')
    expect(result.orthographic).toBe('cota')
    expect(result.missing).toHaveLength(0)
  })

  it('generates words when not in lexicon', () => {
    const result = transformSimplePhrase(
      ['unknown'],
      basicDefinition,
      testLexicon,
      mockGenerateWord
    )

    expect(result.phonemic).toBe('gen-unknown')
    expect(result.missing).toContain('unknown')
  })

  it('applies orthography when orthographic_form is missing', () => {
    // 'world' has phonemic_form 'pako' but orthographic_form is null
    // The function should apply orthography k→c to get 'paco'
    const result = transformSimplePhrase(
      ['world'],
      basicDefinition,
      testLexicon,
      mockGenerateWord
    )

    expect(result.phonemic).toBe('pako')
    // Note: due to implementation, null orthographic_form triggers orthography mapping
    expect(result.orthographic).toBe('paco')
  })

  it('joins multiple words with spaces', () => {
    const result = transformSimplePhrase(
      ['hello', 'world'],
      basicDefinition,
      testLexicon,
      mockGenerateWord
    )

    expect(result.phonemic).toBe('kota pako')
    // 'hello' uses explicit orthographic 'cota', 'world' applies orthography to get 'paco'
    expect(result.orthographic).toBe('cota paco')
  })

  it('handles case insensitivity in lookup', () => {
    const result = transformSimplePhrase(
      ['HELLO', 'Hello'],
      basicDefinition,
      testLexicon,
      mockGenerateWord
    )

    expect(result.phonemic).toBe('kota kota')
    expect(result.missing).toHaveLength(0)
  })

  it('handles empty gloss array', () => {
    const result = transformSimplePhrase(
      [],
      basicDefinition,
      testLexicon,
      mockGenerateWord
    )

    expect(result.phonemic).toBe('')
    expect(result.orthographic).toBe('')
    expect(result.missing).toHaveLength(0)
  })

  it('tracks all missing glosses', () => {
    const result = transformSimplePhrase(
      ['unknown1', 'hello', 'unknown2'],
      basicDefinition,
      testLexicon,
      mockGenerateWord
    )

    expect(result.missing).toEqual(['unknown1', 'unknown2'])
  })
})

