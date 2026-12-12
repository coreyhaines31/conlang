import { SeededRNG, generateWords, type LanguageDefinition, type SyllableTemplate } from './generator'
import { PHONOLOGY_PRESETS } from './presets'

// Fantasy name generator pages (/names/<slug>). Each page tunes one of the editor's sound presets and
// says how to build names from it. Only generation data lives here so the "Generate more" button can
// import it; the written copy for each page is in name-generator-content.ts.

export interface NameGroup {
  id: string
  label: string
  /** One line under the group heading: what the pattern is. */
  pattern: string
  /** Weighted syllable counts for every generated word {w} in this group. */
  syllables: Partial<Record<1 | 2 | 3 | 4, number>>
  /**
   * Name shapes, picked at random. {w} is a word from the page's sound system, {s} a suffix,
   * {e} an epithet, {a}{b} a two-part compound. Anything else is kept as written.
   */
  templates: string[]
  suffixes?: string[]
  epithets?: string[]
  partsA?: string[]
  partsB?: string[]
  /** Shortest generated word {w} to accept, in letters. */
  minWord?: number
  /** Longest finished name to accept, in letters including spaces. */
  maxName?: number
}

export interface NameGenerator {
  slug: string
  /** Short label for links and the hub, e.g. "Elf names". */
  label: string
  /** The editor preset this page starts from. */
  basePreset: string
  kind: 'people' | 'places'
  definition: Required<Pick<LanguageDefinition, 'phonology' | 'phonotactics'>> & LanguageDefinition
  groups: NameGroup[]
  /** Names per group in the server-rendered list and per click of "Generate more". */
  perGroup: number
  /** Longest vowel run to accept; vowel-rich pages raise it. Default NAME_RULES.maxVowels. */
  maxVowels?: number
  /** The seed the server renders with, so the page is the same on every load. */
  seed: number
  related: string[]
}

const preset = (id: string) => {
  const p = PHONOLOGY_PRESETS.find(x => x.id === id)
  if (!p) throw new Error(`Unknown preset ${id}`)
  return p
}

const t = (template: string, weight: number): SyllableTemplate => ({ template, weight })

const elvish = preset('elvish')
const harsh = preset('harsh')
const orcish = preset('orcish')
const alien = preset('alien')

export const NAME_GENERATORS: NameGenerator[] = [
  {
    slug: 'elf',
    label: 'Elf names',
    basePreset: 'elvish',
    kind: 'people',
    seed: 4101,
    perGroup: 12,
    definition: {
      phonology: {
        consonants: elvish.phonology.consonants,
        vowels: elvish.phonology.vowels.filter(v => !v.includes('u')),
      },
      phonotactics: {
        syllableTemplates: elvish.phonotactics.syllableTemplates,
        forbiddenSequences: [...elvish.phonotactics.forbiddenSequences, 'ii', 'ff', 'vv', 'ndnd', 'ngng'],
      },
      generationStyle: { commonEndings: ['el', 'is', 'ira', 'ion', 'eth'] },
    },
    groups: [
      {
        id: 'given',
        label: 'Given names',
        pattern: 'One word of two or three syllables, often closing on -el, -is, -ira, -ion or -eth.',
        syllables: { 2: 3, 3: 2 },
        templates: ['{w}'],
        minWord: 4,
        maxName: 11,
      },
      {
        id: 'family',
        label: 'Family names',
        pattern: 'Two short roots run together into one word: an older name for a place or an ancestor.',
        syllables: { 1: 2, 2: 1 },
        templates: ['{w}{w}'],
        minWord: 2,
        maxName: 12,
      },
    ],
    related: ['high-elf', 'wood-elf', 'dark-elf', 'dragon'],
  },
  {
    slug: 'high-elf',
    label: 'High elf names',
    basePreset: 'elvish',
    kind: 'people',
    seed: 4202,
    perGroup: 12,
    definition: {
      phonology: {
        consonants: ['l', 'r', 'n', 'm', 'th', 's', 'v', 'f'],
        vowels: ['a', 'e', 'i', 'o', 'ae', 'ai', 'ea', 'io'],
      },
      phonotactics: {
        syllableTemplates: [t('CV', 4), t('V', 2), t('CVC', 1)],
        forbiddenSequences: ['ss', 'thth', 'ff', 'aa', 'ee', 'ii', 'oo'],
      },
      generationStyle: { preferredConsonants: ['l', 'r', 'th'], commonEndings: ['iel', 'aren', 'ion', 'ara'] },
    },
    groups: [
      {
        id: 'personal',
        label: 'Personal names',
        pattern: 'Three or four open syllables, nearly every one ending in a vowel.',
        syllables: { 3: 3, 4: 2 },
        templates: ['{w}'],
        minWord: 6,
        maxName: 13,
      },
      {
        id: 'lineage',
        label: 'Lineage names',
        pattern: 'A personal name, then the founder of the line with a house ending: -tharion, -lindar, -essa or -avel.',
        syllables: { 1: 1, 2: 2 },
        templates: ['{w} {w}{s}'],
        suffixes: ['tharion', 'lindar', 'essa', 'avel'],
        minWord: 4,
        maxName: 22,
      },
    ],
    related: ['elf', 'wood-elf', 'dark-elf', 'kingdom'],
  },
  {
    slug: 'wood-elf',
    label: 'Wood elf names',
    basePreset: 'airy',
    kind: 'people',
    seed: 4303,
    perGroup: 8,
    definition: {
      phonology: {
        consonants: ['l', 'r', 'n', 'f', 'h', 'w', 'th', 'v', 'y'],
        vowels: ['a', 'e', 'i', 'o', 'ae', 'ei'],
      },
      phonotactics: {
        syllableTemplates: [t('CV', 3), t('CVC', 2), t('V', 1)],
        forbiddenSequences: ['ww', 'hh', 'yy', 'ff', 'vv', 'thth', 'yi'],
      },
      generationStyle: { preferredConsonants: ['f', 'h', 'w', 'l'] },
    },
    groups: [
      {
        id: 'given',
        label: 'Given names',
        pattern: 'Two syllables, short enough to call across a clearing.',
        syllables: { 2: 4, 1: 1 },
        templates: ['{w}'],
        minWord: 4,
        maxName: 8,
      },
      {
        id: 'clan',
        label: 'Clan names',
        pattern: 'A root with a clan ending: -wen, -falas, -hir or -orin.',
        syllables: { 1: 2, 2: 1 },
        templates: ['{w}{s}'],
        suffixes: ['wen', 'falas', 'hir', 'orin'],
        minWord: 2,
        maxName: 12,
      },
      {
        id: 'byname',
        label: 'Names with a woodland byname',
        pattern: 'A given name and the trade-tongue byname outsiders know them by.',
        syllables: { 2: 1 },
        templates: ['{w} {e}'],
        epithets: [
          'Ashleaf', 'Mossfoot', 'Thornwhistle', 'Owlsight', 'Fernstep', 'Hollowbow',
          'Birchsong', 'Quietbranch', 'Redfox', 'Dewlight', 'Longshadow', 'Barkskin',
        ],
        minWord: 3,
        maxName: 22,
      },
    ],
    related: ['elf', 'high-elf', 'fantasy-town', 'dark-elf'],
  },
  {
    slug: 'dark-elf',
    label: 'Dark elf names',
    basePreset: 'elvish',
    kind: 'people',
    seed: 4404,
    perGroup: 12,
    definition: {
      phonology: {
        consonants: ['z', 'v', 'l', 'r', 'n', 'th', 'sh', 's', 'x', 'd', 'k'],
        vowels: ['a', 'i', 'e', 'y', 'ae', 'ia'],
      },
      phonotactics: {
        syllableTemplates: [t('CVC', 3), t('CV', 3), t('VC', 1)],
        forbiddenSequences: ['xx', 'shsh', 'thth', 'yy', 'iai', 'aea'],
      },
      generationStyle: {
        preferredConsonants: ['z', 'v', 'sh', 'x', 'r'],
        avoidedConsonants: ['d'],
        commonEndings: ['yss', 'iz', 'ra', 'ith'],
      },
    },
    groups: [
      {
        id: 'given',
        label: 'Given names',
        pattern: 'Two or three syllables with a closed, hissing or buzzing end.',
        syllables: { 2: 3, 3: 2 },
        templates: ['{w}'],
        minWord: 4,
        maxName: 11,
      },
      {
        id: 'house',
        label: 'House names',
        pattern: 'House, then a root with a house ending: -zyr, -ith, -aen or -vraal.',
        syllables: { 1: 1, 2: 2 },
        templates: ['House {w}{s}'],
        suffixes: ['zyr', 'ith', 'aen', 'vraal'],
        minWord: 2,
        maxName: 20,
      },
    ],
    related: ['elf', 'high-elf', 'orc', 'dragon'],
  },
  {
    slug: 'dwarf',
    label: 'Dwarf names',
    basePreset: 'harsh',
    kind: 'people',
    seed: 4505,
    perGroup: 8,
    definition: {
      phonology: {
        consonants: ['b', 'd', 'g', 'k', 't', 'r', 'n', 'm', 'th', 'z', 'gr', 'br', 'dr', 'kh'],
        vowels: ['a', 'o', 'u', 'i', 'e'],
      },
      phonotactics: {
        syllableTemplates: [t('CVC', 4), t('CVCC', 1), t('CCVC', 1)],
        forbiddenSequences: [...harsh.phonotactics.forbiddenSequences, 'khkh', 'grgr', 'brbr', 'drdr', 'thth', 'nn', 'mm'],
      },
      generationStyle: { preferredVowels: ['a', 'o', 'u'], preferredConsonants: ['d', 'g', 'r', 'k', 'th'] },
    },
    groups: [
      {
        id: 'given',
        label: 'Given names',
        pattern: 'One or two heavy syllables, each closed by a consonant.',
        syllables: { 1: 2, 2: 3 },
        templates: ['{w}'],
        minWord: 4,
        maxName: 9,
      },
      {
        id: 'clan',
        label: 'Clan names in their own tongue',
        pattern: 'A root with a clan ending: -dum, -grim, -rak or -azar.',
        syllables: { 1: 2, 2: 1 },
        templates: ['{w}{s}'],
        suffixes: ['dum', 'grim', 'rak', 'azar'],
        minWord: 3,
        maxName: 11,
      },
      {
        id: 'byname',
        label: 'Clan bynames in the trade tongue',
        pattern: 'A given name and a two-part byname from a material and a craft or trait.',
        syllables: { 1: 1, 2: 1 },
        templates: ['{w} {a}{b}'],
        partsA: ['Iron', 'Stone', 'Granite', 'Coal', 'Anvil', 'Deep', 'Copper', 'Flint', 'Ember', 'Slate', 'Silver', 'Basalt'],
        partsB: ['beard', 'hammer', 'delve', 'forge', 'shield', 'fist', 'helm', 'vein', 'brow', 'shaft'],
        minWord: 3,
        maxName: 22,
      },
    ],
    related: ['orc', 'kingdom', 'fantasy-town', 'dragon'],
  },
  {
    slug: 'orc',
    label: 'Orc names',
    basePreset: 'orcish',
    kind: 'people',
    seed: 4606,
    perGroup: 8,
    definition: {
      phonology: orcish.phonology,
      phonotactics: {
        syllableTemplates: orcish.phonotactics.syllableTemplates,
        forbiddenSequences: [...orcish.phonotactics.forbiddenSequences, 'zgzg', 'ghgh', 'khkh', 'grgr', 'krkr', 'zgk', 'kzg'],
      },
    },
    groups: [
      {
        id: 'given',
        label: 'Given names',
        pattern: 'One or two blunt syllables, built mostly from back vowels.',
        syllables: { 1: 3, 2: 2 },
        templates: ['{w}'],
        minWord: 3,
        maxName: 9,
      },
      {
        id: 'deed',
        label: 'Names with a deed-name',
        pattern: 'A given name and the deed-name it was earned with.',
        syllables: { 1: 2, 2: 1 },
        templates: ['{w} {e}'],
        epithets: [
          'Ironjaw', 'Bonebreaker', 'Half-Ear', 'Ash-Born', 'Red Tusk', 'the Unbowed',
          'Skullcleaver', 'Wolf-Rider', 'the Twice-Killed', 'Gravel-Voice', 'Spear-Breaker', 'One-Eye',
        ],
        minWord: 3,
        maxName: 22,
      },
      {
        id: 'clan',
        label: 'Clan names',
        pattern: 'A root with a clan ending, -ruk, -gash, -mog or -dush, in a short formula.',
        syllables: { 1: 3, 2: 1 },
        templates: ['The {w}{s}', '{w}{s} Clan'],
        suffixes: ['ruk', 'gash', 'mog', 'dush'],
        minWord: 2,
        maxName: 16,
      },
    ],
    related: ['dwarf', 'dark-elf', 'dragon', 'kingdom'],
  },
  {
    slug: 'dragon',
    label: 'Dragon names',
    basePreset: 'harsh',
    kind: 'people',
    seed: 4707,
    perGroup: 8,
    definition: {
      phonology: {
        consonants: ['v', 'r', 'th', 'x', 'k', 's', 'z', 'l', 'm', 'gr', 'dr'],
        vowels: ['a', 'o', 'y', 'e', 'i', 'au'],
      },
      phonotactics: {
        syllableTemplates: [t('CV', 2), t('CVC', 3), t('CCVC', 1)],
        forbiddenSequences: ['xx', 'thth', 'grgr', 'drdr', 'yy', 'ss', 'zz'],
      },
      generationStyle: { preferredConsonants: ['v', 'r', 'th', 'x'], commonEndings: ['ax', 'yx', 'oth', 'eth'] },
    },
    groups: [
      {
        id: 'true',
        label: 'True names',
        pattern: 'Three or four syllables, the long name a dragon gives no one lightly.',
        syllables: { 3: 3, 4: 2 },
        templates: ['{w}'],
        minWord: 7,
        maxName: 14,
      },
      {
        id: 'short',
        label: 'Spoken names',
        pattern: 'A short root with a hard ending, -rax, -thar, -yx or -orn: the name mortals dare to use.',
        syllables: { 1: 2, 2: 2 },
        templates: ['{w}{s}'],
        suffixes: ['rax', 'thar', 'yx', 'orn'],
        minWord: 2,
        maxName: 10,
      },
      {
        id: 'titled',
        label: 'Names with a title',
        pattern: 'A spoken name and the title a region gave it.',
        syllables: { 2: 2, 3: 1 },
        templates: ['{w} {e}'],
        epithets: [
          'the Ash-Winged', 'the Undying', 'Storm-Crowned', 'the Old Flame', 'the Gilded', 'Bane of Ships',
          'the Patient', 'Scale-of-Night', 'the Mountain-Sleeper', 'Who Counts the Gold', 'the Pale', 'Ember-Eyed',
        ],
        minWord: 4,
        maxName: 28,
      },
    ],
    related: ['dark-elf', 'orc', 'alien', 'kingdom'],
  },
  {
    slug: 'alien',
    label: 'Alien names',
    basePreset: 'alien',
    kind: 'people',
    seed: 4808,
    perGroup: 8,
    definition: {
      phonology: alien.phonology,
      phonotactics: alien.phonotactics,
    },
    groups: [
      {
        id: 'personal',
        label: 'Personal names',
        pattern: "Two roots split by a glottal stop, written as an apostrophe.",
        syllables: { 1: 3, 2: 1 },
        templates: ["{w}'{w}"],
        minWord: 2,
        maxName: 13,
      },
      {
        id: 'species',
        label: 'Species names',
        pattern: 'A root with a collective ending, -ri, -oth, -ix or -aan, often with "the".',
        syllables: { 1: 2, 2: 2 },
        templates: ['The {w}{s}', '{w}{s}'],
        suffixes: ['ri', 'oth', 'ix', 'aan'],
        minWord: 2,
        maxName: 14,
      },
      {
        id: 'world',
        label: 'Homeworld names',
        pattern: 'A root plus the survey designation a human crew would tack on.',
        syllables: { 2: 2, 3: 1 },
        templates: ['{w} {e}'],
        epithets: ['Prime', 'IV', 'Major', 'Tertius', 'b', 'VII', 'Minor', 'Station', 'II', 'Deep'],
        minWord: 4,
        maxName: 18,
      },
    ],
    related: ['dragon', 'dark-elf', 'kingdom', 'orc'],
  },
  {
    slug: 'kingdom',
    label: 'Kingdom names',
    basePreset: 'balanced',
    kind: 'places',
    seed: 4909,
    perGroup: 8,
    definition: {
      phonology: {
        consonants: ['v', 'l', 'r', 'd', 'n', 'm', 'th', 'k', 's', 'g', 'br', 'dr'],
        vowels: ['a', 'e', 'i', 'o', 'ae'],
      },
      phonotactics: {
        syllableTemplates: [t('CV', 3), t('CVC', 2), t('V', 1)],
        forbiddenSequences: ['brbr', 'drdr', 'thth', 'aeae', 'ss'],
      },
    },
    groups: [
      {
        id: 'realm',
        label: 'Realm names',
        pattern: 'A root with a land ending: -ia, -or, -and, -eth or -ara.',
        syllables: { 1: 1, 2: 3 },
        templates: ['{w}{s}'],
        suffixes: ['ia', 'or', 'and', 'eth', 'ara'],
        minWord: 4,
        maxName: 11,
      },
      {
        id: 'formal',
        label: 'Formal names',
        pattern: 'The style a treaty or a herald would use: a form of rule, then the realm.',
        syllables: { 2: 2, 3: 1 },
        templates: ['The {e} of {w}'],
        epithets: [
          'Kingdom', 'High Kingdom', 'Grand Duchy', 'Principality', 'Free Realm', 'Dominion', 'March', 'Empire',
          'Holy Realm', 'Twin Crowns',
        ],
        minWord: 4,
        maxName: 30,
      },
      {
        id: 'capital',
        label: 'Capital cities',
        pattern: 'A root with a city ending: -dor, -athis, -um or -enhal.',
        syllables: { 1: 2, 2: 2 },
        templates: ['{w}{s}'],
        suffixes: ['dor', 'athis', 'um', 'enhal'],
        minWord: 3,
        maxName: 11,
      },
    ],
    related: ['fantasy-town', 'dwarf', 'high-elf', 'dragon'],
  },
  {
    slug: 'fantasy-town',
    label: 'Fantasy town names',
    basePreset: 'balanced',
    kind: 'places',
    seed: 5010,
    perGroup: 8,
    definition: {
      phonology: {
        consonants: ['b', 'd', 'f', 'g', 'h', 'k', 'l', 'm', 'n', 'p', 'r', 's', 't', 'w', 'th', 'sh'],
        vowels: ['a', 'e', 'i', 'o', 'u', 'ea'],
      },
      phonotactics: {
        syllableTemplates: [t('CVC', 4), t('CV', 2)],
        forbiddenSequences: ['thth', 'shsh', 'hh', 'ww', 'wu', 'hl', 'hr', 'hn', 'hm'],
      },
    },
    groups: [
      {
        id: 'village',
        label: 'Villages',
        pattern: 'An old root with a farmstead ending: -by, -ham, -thorpe, -wick or -ley.',
        syllables: { 1: 1 },
        templates: ['{w}{s}', '{w}{s}', 'Little {w}{s}', 'Upper {w}{s}'],
        suffixes: ['by', 'ham', 'thorpe', 'wick', 'ley'],
        minWord: 3,
        maxName: 16,
      },
      {
        id: 'town',
        label: 'Market towns',
        pattern: 'An old root with a crossing or market ending: -ford, -bridge, -bury, -port or -minster.',
        syllables: { 1: 3, 2: 1 },
        templates: ['{w}{s}', '{w}{s}', 'Market {w}', '{w}{s} Cross'],
        suffixes: ['ford', 'bridge', 'bury', 'port', 'minster'],
        minWord: 4,
        maxName: 16,
      },
      {
        id: 'descriptive',
        label: 'Descriptive names',
        pattern: 'Plain words that describe the spot, the names newer settlements get.',
        syllables: { 1: 1 },
        templates: ['{a}{b}'],
        partsA: ['Oak', 'Mill', 'Ash', 'Raven', 'Thorn', 'Willow', 'Elder', 'Black', 'Fox', 'Bramble', 'Moss', 'Salt', 'Crow', 'Heron'],
        partsB: ['brook', 'ford', 'stead', 'hollow', 'mere', 'dale', 'well', 'gate', 'marsh', 'field'],
        maxName: 14,
      },
    ],
    related: ['kingdom', 'dwarf', 'wood-elf', 'elf'],
  },
]

export function getNameGenerator(slug: string): NameGenerator | undefined {
  return NAME_GENERATORS.find(g => g.slug === slug)
}

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

// Readability rules on top of each page's sound system. The engine joins syllables freely, so a
// CVC syllable followed by a CCV one can stack four consonants; names have to be sayable at a table.
export const NAME_RULES = {
  /** The only two-consonant openings a name may start with. */
  onsets: ['th', 'sh', 'ch', 'kh', 'gh', 'zh', 'dh', 'br', 'dr', 'gr', 'kr', 'tr', 'fr', 'vr', 'tl', 'ts'],
  /** The only two-consonant endings a name may close on. */
  codas: [
    'th', 'sh', 'ch', 'kh', 'gh', 'zh', 'dh', 'nd', 'ng', 'nt', 'nk', 'rk', 'rd', 'rn', 'rm', 'rg', 'rz',
    'rs', 'rth', 'ld', 'lt', 'lm', 'st', 'sk', 'ss', 'zz', 'mb', 'tl', 'ts', 'qh',
  ],
  /** Longest run of consonant sounds inside a name; th, sh and the like count as one. */
  maxConsonants: 2,
  maxVowels: 2,
  /** Rejected anywhere in a name, so a random batch never prints a slur or a swear word. */
  blocked: ['shit', 'fuc', 'fuk', 'cunt', 'nig', 'fag', 'cum', 'tit', 'dick', 'cock', 'rape', 'nazi', 'slut', 'whor', 'piss', 'kkk', 'jew', 'gay', 'homo', 'anus', 'porn', 'sex', 'kill'],
}

/** Whether a generated word reads as a name: allowed openings and endings, no long runs, no blocked strings. */
export function isSayable(word: string, vowels: string, maxVowels = NAME_RULES.maxVowels): boolean {
  const w = word.toLowerCase()
  if (NAME_RULES.blocked.some(b => w.includes(b))) return false
  const isV = (ch: string) => ch !== '' && vowels.includes(ch)
  for (const part of w.split("'").filter(Boolean)) {
    // w and h only lead into a vowel, unless h is the second half of th, sh, ch, kh, gh, zh, dh or qh.
    for (let i = 0; i < part.length; i++) {
      const ch = part[i]
      if ((ch === 'w' || (ch === 'h' && !'tsckgzdq'.includes(part[i - 1] ?? ''))) && !isV(part[i + 1] ?? '')) return false
    }
    const runs = part.match(new RegExp(`[${vowels}]+|[^${vowels}]+`, 'g')) ?? []
    for (const [i, run] of runs.entries()) {
      if (isV(run[0])) {
        if (run.length > maxVowels) return false
        continue
      }
      if (run.length < 2) continue
      if (i === 0 && !NAME_RULES.onsets.includes(run)) return false
      if (i === runs.length - 1 && !NAME_RULES.codas.includes(run)) return false
      // A digraph such as th counts as one sound.
      if (run.replace(/([tsckgzdq])h/g, '$1').length > NAME_RULES.maxConsonants) return false
    }
  }
  return true
}

/** The letters a page treats as vowels: y counts only where the page lists it as one. */
function vowelLetters(gen: NameGenerator): string {
  return 'aeiou' + (gen.definition.phonology.vowels.some(v => v.includes('y')) ? 'y' : '')
}

// Smooths the seams a suffix can leave: a doubled vowel ("ia" + "ara") and runs of three letters.
function join(root: string, suffix: string): string {
  const vowels = 'aeiouy'
  let r = root
  if (vowels.includes(r.slice(-1)) && vowels.includes(suffix.charAt(0))) r = r.slice(0, -1)
  return (r + suffix).replace(/(.)\1\1+/g, '$1$1')
}

function groupSeed(seed: number, gen: NameGenerator, group: NameGroup): number {
  let h = seed >>> 0
  for (const ch of `${gen.slug}/${group.id}`) h = (Math.imul(h ^ ch.charCodeAt(0), 16777619) + 1) >>> 0
  return h
}

/**
 * Names for one group, from the page's sound system at this seed. The same seed always gives the same
 * names; no name repeats within the batch.
 */
export function generateGroupNames(gen: NameGenerator, group: NameGroup, seed: number, count = gen.perGroup): string[] {
  const s = groupSeed(seed, gen, group)
  const rng = new SeededRNG(s)
  const definition: LanguageDefinition = {
    ...gen.definition,
    generationStyle: {
      ...gen.definition.generationStyle,
      syllableLengthDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, ...group.syllables },
    },
  }
  const minWord = group.minWord ?? 2
  const vowels = vowelLetters(gen)
  const sayable = (w: string) => isSayable(w, vowels, gen.maxVowels)
  // Apostrophes are glottal stops inside a name; they never open or close a word.
  const pool = generateWords(s, count * 40, definition)
    .map(w => w.orthographic.replace(/^'+|'+$/g, '').replace(/'{2,}/g, "'"))
    .filter(w => w.length >= minWord && sayable(w))
  let next = 0
  const word = () => pool[next++ % pool.length]
  // Suffixes, epithets and compound parts are dealt from a shuffled deck, so a batch uses each before repeating.
  const decks = new Map<string[], string[]>()
  const draw = (list: string[] = ['']) => {
    let deck = decks.get(list)
    if (!deck?.length) decks.set(list, (deck = rng.shuffle(list)))
    return deck.pop()!
  }

  const names: string[] = []
  const seen = new Set<string>()
  for (let attempt = 0; names.length < count && attempt < count * 30; attempt++) {
    const template = rng.pick(group.templates)
    let name = ''
    // Words that came from the sound system, checked again once a suffix is joined on.
    const generated = new Set<number>()
    const tokenIndex = () => name.split(' ').length - 1
    // Each token is replaced in order; a suffix attaches to the word right before it.
    for (const part of template.split(/(\{[wseab]\})/).filter(Boolean)) {
      if (part === '{w}') {
        name += name === '' || name.endsWith(' ') ? capitalize(word()) : word()
        generated.add(tokenIndex())
      } else if (part === '{s}') name = join(name, draw(group.suffixes))
      else if (part === '{e}') name += draw(group.epithets)
      else if (part === '{a}') name += draw(group.partsA)
      else if (part === '{b}') name = join(name, draw(group.partsB))
      else name += part
    }
    const tokens = name.split(' ')
    if ([...generated].some(i => !sayable(tokens[i]))) continue
    if (group.maxName && name.length > group.maxName) continue
    if (NAME_RULES.blocked.some(b => name.toLowerCase().includes(b))) continue
    if (seen.has(name.toLowerCase())) continue
    seen.add(name.toLowerCase())
    names.push(name)
  }
  return names
}

export function generateNameSet(gen: NameGenerator, seed = gen.seed) {
  return gen.groups.map(group => ({ group, names: generateGroupNames(gen, group, seed) }))
}

/** Syllable shapes with their share of picks, e.g. [{ template: 'CV', percent: 43 }]. */
export function templateShares(templates: SyllableTemplate[] | string[]) {
  const weighted = templates.map(x => (typeof x === 'string' ? { template: x, weight: 1 } : x))
  const total = weighted.reduce((sum, x) => sum + x.weight, 0)
  return weighted.map(x => ({ template: x.template, percent: Math.round((x.weight / total) * 100) }))
}
