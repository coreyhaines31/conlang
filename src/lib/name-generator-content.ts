// Written copy for the /names/<slug> pages. Amp draft for Corey's review.
// Every claim about sounds here must match the page's config in name-generators.ts.

export interface NamePageContent {
  title: string
  description: string
  h1: string
  intro: string
  /** One or two sentences for the /names hub and related links. */
  summary: string
  sound: { heading: string; paragraphs: string[] }
  conventions: { heading: string; paragraphs: string[] }
  tips: { heading: string; items: string[] }
  faq: Array<{ q: string; a: string }>
}

export const NAME_PAGE_CONTENT: Record<string, NamePageContent> = {
  elf: {
    title: 'Elf Name Generator: Elvish Names from a Real Sound System | Conlang',
    description:
      'Generate elf names that sound like one language: given names and family names built from a liquid, vowel-rich sound system you can see and edit.',
    h1: 'Elf name generator',
    intro:
      'These elf names come from one small sound system, so a whole cast sounds like it grew up speaking the same language. Press Generate more for a fresh batch, or open the sounds in the editor and make them your own.',
    summary: 'Flowing given names and compound family names from a sound system built on l, r, n and th.',
    sound: {
      heading: 'Why these names sound elvish',
      paragraphs: [
        'The sound system leans on liquids and nasals: l, r, n and m do most of the work, with th and dh for a soft, breathy middle and nd and ng to give a name some weight. There is no k, no g, no t and no p. Leaving out the hard stops is most of what makes a name feel elvish in fantasy, because the ear hears a stream of sound with no sharp edges.',
        'Syllables are short. Most are a consonant and a vowel (CV) or a lone vowel (V), so names alternate sound and breath: Faleth, Amvira, Lorail. The diphthongs ae and ai add a lilt in the middle of a word without making it longer. About three names in ten end on -el, -is, -ira, -ion or -eth, which gives the batch a family resemblance without making every name rhyme.',
      ],
    },
    conventions: {
      heading: 'How the names are built',
      paragraphs: [
        'Given names are a single word of two or three syllables. Family names are two short roots run together, the way many real surnames began as a place or an ancestor and fused over time. A family name is a little heavier than a given name, so the pair reads naturally: the light name first, the old one after.',
        'Every name passes the same checks before it is shown: it has to open and close on a sound cluster a reader can say, never stack more than two consonants or two vowels, and never spell an unfortunate English word.',
      ],
    },
    tips: {
      heading: 'Using elf names in a story or campaign',
      items: [
        'Pick one family name for a whole household and vary only the given names; the shared root does the worldbuilding for you.',
        'Give older characters three-syllable names and younger ones two. Readers pick up on the pattern even if you never explain it.',
        'If a name is hard to say aloud at the table, drop a syllable rather than reroll it. The sound will still match the rest.',
        'Keep a short list of the endings you like and reuse them for titles and places, so a map and a cast feel like one culture.',
      ],
    },
    faq: [
      {
        q: 'Are these names from an existing fictional language?',
        a: 'No. They are generated from a small set of sounds and syllable rules. They follow genre habits, such as soft consonants and open syllables, but they are not words from any published setting.',
      },
      {
        q: 'Can I use the names in my book or game?',
        a: 'Conlang does not claim the names it generates. Check that a name is not already well known in your genre before you build a character on it.',
      },
      {
        q: 'How is this different from the high elf and wood elf generators?',
        a: 'High elf names use longer, almost all-open syllables and a lineage name. Wood elf names are shorter and breathier, with f, h and w. This page sits between the two.',
      },
    ],
  },

  'high-elf': {
    title: 'High Elf Name Generator: Long, Formal Elvish Names | Conlang',
    description:
      'Generate high elf names: long, vowel-rich personal names and formal lineage names, made from a sound system with no harsh consonants at all.',
    h1: 'High elf name generator',
    intro:
      'High elf names are long on purpose. They come from a sound system where almost every syllable ends in a vowel, so the names take time to say, which is the point for a people who count their age in centuries.',
    summary: 'Long, open-syllabled personal names with a formal lineage name, for courtly and ancient elves.',
    sound: {
      heading: 'Why these names sound high and formal',
      paragraphs: [
        'Only eight consonants are allowed: l, r, n, m, th, s, v and f, with l, r and th picked more often than the rest. Nothing here is a stop like k or d, so there is nothing to clip a name short. The vowels include four diphthongs (ae, ai, ea and io), and lone-vowel syllables are common, so names like Rethaova or Eathionaren glide from vowel to vowel.',
        'Most syllables are open: CV makes up more than half of them and a bare V most of the rest, with a closed CVC only now and then. Names run to three or four syllables. Endings such as -iel, -aren, -ion and -ara show up on about three names in ten, which makes them sound like a set without sounding repetitive.',
      ],
    },
    conventions: {
      heading: 'Personal names and lineage names',
      paragraphs: [
        'A personal name is used by family and close friends. In formal settings a high elf gives a lineage name too: a shorter personal name, then the founder of their line with a house ending, -tharion, -lindar, -essa or -avel. Two people with the same ending belong to the same house, whatever their personal names.',
        'Because the lineage form is long, the generator keeps the personal name in it to one or two syllables. In dialogue, characters can drop the lineage entirely, and the gap between the long and the short form tells the reader who is being polite.',
      ],
    },
    tips: {
      heading: 'Writing high elves with these names',
      items: [
        'Assign each noble house one of the four endings and keep it for the whole book.',
        'Use the full lineage name the first time a character speaks at court, and the personal name after that.',
        'Shorten names for nicknames by keeping the first two syllables: Lailalaithaer becomes Laila.',
        'For a decaying or exiled house, borrow a consonant the system leaves out, like k. One harsh sound in a soft name says a lot.',
      ],
    },
    faq: [
      {
        q: 'Why are these names so long?',
        a: 'The sound system mostly allows open syllables, and names are three or four syllables long. Long, flowing names are a genre convention for old, formal elves, and this page leans into it.',
      },
      {
        q: 'Can I make them shorter?',
        a: 'Open the sounds in the editor and lower the weight of four-syllable words in the Style tab, or add more CVC syllables in Phonotactics.',
      },
      {
        q: 'Is this a translator for an elvish language?',
        a: 'No. Conlang generates new words from sound rules; it does not translate into any existing fictional language.',
      },
    ],
  },

  'wood-elf': {
    title: 'Wood Elf Name Generator: Short, Breathy Forest Names | Conlang',
    description:
      'Generate wood elf names: short given names, clan names and woodland bynames, from a soft sound system full of f, h and w.',
    h1: 'Wood elf name generator',
    intro:
      'Wood elf names are short and breathy, built for calling through trees. This generator gives you given names, clan names, and the plain-speech bynames other peoples use for them.',
    summary: 'Short given names, clan names and woodland bynames from a breathy sound system of f, h and w.',
    sound: {
      heading: 'Why these names sound like the forest',
      paragraphs: [
        'The consonants are l, r, n, f, h, w, th, v and y, with f, h, w and l chosen more often than the rest. Most of these are made with air instead of a hard stop, so a name like Feinlei or Laeho sounds a bit like wind in leaves. The vowels are the plain five minus u, plus the diphthongs ae and ei, which keep names bright.',
        'Syllables are mostly CV and CVC, with a few lone vowels. Given names are usually two syllables and rarely one. Shorter names than the other elf pages make these feel practical rather than courtly: a name you can shout to a hunting partner forty yards away.',
      ],
    },
    conventions: {
      heading: 'Given names, clans and bynames',
      paragraphs: [
        'A clan name is a short root with one of four endings, -wen, -falas, -hir or -orin. The ending marks which clan someone belongs to, so the generator deals them out evenly across a batch.',
        'The third list pairs a given name with a byname in the trade tongue, such as Mossfoot or Owlsight. Outsiders rarely learn a wood elf\'s clan, so these bynames are how traders and adventurers tell one elf from another. They are English on purpose: they are what other characters call the elf, not the elf\'s own word.',
      ],
    },
    tips: {
      heading: 'Using wood elf names in play',
      items: [
        'Let player characters pick a byname that describes something they did, then keep the generated given name for when they are among their own people.',
        'Give each clan one landmark and name it with the clan ending: a river called Haehir belongs to the -hir clan.',
        'Keep wood elf names one syllable shorter than high elf names in the same setting. The contrast tells readers the two cultures apart.',
        'If you need a name for an animal companion, use a one-syllable root from the given name list.',
      ],
    },
    faq: [
      {
        q: 'Why do some names have an English byname?',
        a: 'The byname is what outsiders call the character. The given name comes from the generated sound system; the byname comes from a list of woodland words, so you can tell the two apart at a glance.',
      },
      {
        q: 'Can I turn these names into a whole language?',
        a: 'Yes. Open the sound in the editor to generate ordinary words, sample phrases and a script from the same sounds.',
      },
      {
        q: 'What separates wood elf from the main elf generator?',
        a: 'Wood elf names are shorter, avoid nd and ng, and favor breathy sounds like f, h and w. The main elf page keeps th, dh, nd and ng for a heavier, older feel.',
      },
    ],
  },

  'dark-elf': {
    title: 'Dark Elf Name Generator: Sharp, Sibilant Elvish Names | Conlang',
    description:
      'Generate dark elf names and house names from a sound system of z, v, sh and x: elvish in shape, but closed and hissing at the edges.',
    h1: 'Dark elf name generator',
    intro:
      'Dark elf names keep the grace of elvish but close their syllables with a hiss or a buzz. This generator gives you given names and house names from one sound system.',
    summary: 'Elvish-shaped names closed with z, x and sh, plus noble house names.',
    sound: {
      heading: 'Why these names sound dark',
      paragraphs: [
        'The sound system starts from elvish, keeps l, r, n, v and th, then adds the sibilants and buzzes: z, s, sh and x, with z, v, sh, x and r favored over the rest. It includes y as a vowel, which gives names like Yrzy or Zyxraz an unfamiliar spelling without making them hard to say. The vowels a, i, e, y, ae and ia lean toward the front of the mouth, which sounds sharper than the round o and u.',
        'Unlike the other elf pages, closed syllables (CVC) are as common as open ones. A name that ends on a consonant sounds clipped and deliberate. About three names in ten end on -yss, -iz, -ra or -ith, a small set of endings that gives the culture a recognizable signature.',
      ],
    },
    conventions: {
      heading: 'Given names and noble houses',
      paragraphs: [
        'Given names run two or three syllables. House names put the word House in front of a root and a house ending, -zyr, -ith, -aen or -vraal. In a society organized around rival houses, the ending matters more than the root: it tells everyone at a glance which alliance a stranger belongs to.',
        'The house form is long enough to be formal and short enough to be spat as an insult. A character who drops the word House when naming a rival is being rude, and readers will feel it.',
      ],
    },
    tips: {
      heading: 'Using dark elf names in a campaign',
      items: [
        'Pick three or four house names for your main factions before play and keep the rest of the list for minor houses.',
        'Let villains have the longest names in the batch. A name with an x and a z in it is hard to forget.',
        'Reuse a house ending for a city or temple the house controls, so places and people share a signature.',
        'Pair this page with the elf generator when two related cultures split long ago: shared sounds, different endings.',
      ],
    },
    faq: [
      {
        q: 'Are these names from a published game setting?',
        a: 'No. They follow broad genre habits for dark or underground elves, such as sibilants and closed syllables, and are generated fresh from the sound system shown on this page.',
      },
      {
        q: 'Why does y count as a vowel?',
        a: 'Using y as a vowel makes spellings look less familiar to English readers while keeping names easy to say. You can remove it in the editor.',
      },
      {
        q: 'Can I get only house names?',
        a: 'Generate more refreshes both lists at once. To focus on houses, open the sounds in the editor and use the Names tab to generate faction names.',
      },
    ],
  },

  dwarf: {
    title: 'Dwarf Name Generator: Heavy Clan Names and Bynames | Conlang',
    description:
      'Generate dwarf names from a heavy sound system of stops and clusters: given names, clan names in their own tongue, and trade-tongue bynames.',
    h1: 'Dwarf name generator',
    intro:
      'Dwarf names here are short and heavy, made of closed syllables that land like a hammer. You get given names, clan names in the dwarves\' own tongue, and the bynames they use with outsiders.',
    summary: 'Short, heavy given names, clan names with -dum and -grim, and bynames like Stonehammer.',
    sound: {
      heading: 'Why these names sound dwarvish',
      paragraphs: [
        'The sound system starts from the editor\'s Harsh preset. It keeps the stops b, d, g, k and t, adds th and the voiced z, and allows the clusters gr, br and dr as single sounds, with kh for a rough throat sound. The vowels are the plain five, with the back vowels a, o and u picked more often, which gives names a low, round color: Dothrad, Ragtob, Guth.',
        'Nearly every syllable is closed. CVC is the most common shape by far, with a few CVCC and CCVC syllables for weight. Given names are one or two syllables. A name never stacks more than two consonant sounds in a row, so they stay heavy without turning into tongue twisters.',
      ],
    },
    conventions: {
      heading: 'Three kinds of dwarf name',
      paragraphs: [
        'A clan name in the dwarves\' own tongue is a root plus one of four endings, -dum, -grim, -rak or -azar. Think of the ending as the clan\'s hall or founding line.',
        'With outsiders, dwarves give a byname in the trade tongue made of a material and a craft or trait: Granitefist, Emberforge, Coalshaft. These are English compounds on purpose, because they are translations a human merchant could remember. The generator pairs each byname with a given name so you can see the whole form.',
      ],
    },
    tips: {
      heading: 'Using dwarf names at the table',
      items: [
        'Give a player dwarf all three: a given name for friends, a clan name for oaths, and a byname for everyone else.',
        'Tie bynames to the clan\'s trade. If the clan mines silver, its bynames should start with Silver more often than not.',
        'Use one-syllable given names for warriors and two-syllable ones for elders or priests.',
        'Name halls and mines with the clan endings, so Tokhdum can be a family and a fortress.',
      ],
    },
    faq: [
      {
        q: 'Do these names come from Norse or another real language?',
        a: 'No. They are generated from a sound system of stops and clusters. Real languages with similar sounds exist, but no word here is borrowed from one.',
      },
      {
        q: 'Why are the bynames in English?',
        a: 'They stand for what other peoples call a dwarf, so they are written in the reader\'s language. The given and clan names come from the dwarvish sound system.',
      },
      {
        q: 'How do I make the names softer?',
        a: 'Open the sounds in the editor and remove kh and the clusters, or add more CV syllables in Phonotactics.',
      },
    ],
  },

  orc: {
    title: 'Orc Name Generator: Guttural Names, Deed-Names and Clans | Conlang',
    description:
      'Generate orc names from a guttural sound system: blunt given names, deed-names earned in battle, and clan names built on -ruk and -gash.',
    h1: 'Orc name generator',
    intro:
      'Orc names are short, blunt and loud. This generator builds them from the editor\'s Orcish preset and adds two naming traditions on top: the deed-name and the clan.',
    summary: 'Blunt one- and two-syllable names, deed-names like Ironjaw, and clans built on -ruk and -gash.',
    sound: {
      heading: 'Why these names sound orcish',
      paragraphs: [
        'The sound system is the Orcish preset unchanged: g, k, r, z, b and d, the throat sounds gh and kh, the hiss sh, and the clusters gr, kr and zg. The only vowels are a, o, u and the long oo, all made at the back of the mouth. With no e or i, there is nothing bright in these names; Brokh, Gragh and Boosh are all low and round.',
        'Syllables are almost always closed and often clustered: CVC, CVCC and CCVC make up most of them. Given names are one or two syllables, so they sound like something shouted over noise.',
      ],
    },
    conventions: {
      heading: 'Given names, deed-names and clans',
      paragraphs: [
        'An orc is born with a given name and earns a deed-name: Ironjaw, One-Eye, the Unbowed. The deed-name is the one others use, and losing it is a disgrace. The generator pairs each deed-name with a given name so you can hear how they sit together.',
        'Clan names are a root with one of four endings, -ruk, -gash, -mog or -dush, either with the word Clan after it or with The in front. A single war band can use both forms: "the Kakruk" in a war cry, "Kakruk Clan" when a chief negotiates.',
      ],
    },
    tips: {
      heading: 'Using orc names in a campaign',
      items: [
        'Let orc player characters change their deed-name when they do something memorable at the table.',
        'Give a chieftain a two-syllable given name and every follower one syllable. Status shows in length.',
        'Keep clan endings consistent per region so players can guess who sent the raiders.',
        'Not every orc has to be a villain. A deed-name like Spear-Breaker can belong to a peacemaker who broke the spears.',
      ],
    },
    faq: [
      {
        q: 'Why do some names have English parts?',
        a: 'Deed-names are given in the common tongue so allies and enemies understand them. The given names and clan roots come from the orcish sound system.',
      },
      {
        q: 'Can I get names for half-orcs?',
        a: 'Open the sounds in the editor and add the vowels e and i. The names will keep their weight but sound less alien to human ears.',
      },
      {
        q: 'Are these names from a specific game?',
        a: 'No. They follow broad genre habits for orcs, such as guttural consonants and back vowels, and are generated fresh each time.',
      },
    ],
  },

  dragon: {
    title: 'Dragon Name Generator: True Names, Spoken Names and Titles | Conlang',
    description:
      'Generate dragon names: long true names, short spoken names ending in -rax or -thar, and the titles mortals give them, from one sound system.',
    h1: 'Dragon name generator',
    intro:
      'A dragon has more than one name. This generator gives you three: the long true name, the short name mortals use, and the title a frightened region adds to it.',
    summary: 'Long true names, short spoken names ending in -rax or -thar, and titles like the Ash-Winged.',
    sound: {
      heading: 'Why these names sound draconic',
      paragraphs: [
        'The sound system mixes grand and harsh: the smooth v, l, m and th sit beside x, k, z and the clusters gr and dr, with v, r, th and x picked most often. That mix is the point. A dragon name should sound beautiful and dangerous at once, like Rauzithiyx or Vikoxthyteth. The vowels are a, o, e, i, the diphthong au, and y used as a vowel, which makes names look old on the page.',
        'Closed CVC syllables are the most common, with open CV syllables for flow and an occasional CCVC for a hard edge. About three names in ten end in -ax, -yx, -oth or -eth.',
      ],
    },
    conventions: {
      heading: 'True names, spoken names and titles',
      paragraphs: [
        'True names are three or four syllables long. In many stories, knowing a dragon\'s true name gives power over it, so treat these as secrets that cost something to learn.',
        'Spoken names are a short root with -rax, -thar, -yx or -orn: Kothrax, Xauthar, Drorax. They are what villagers dare to say. Titles come last, and they describe what the dragon did or how it is seen: the Ash-Winged, Bane of Ships, Who Counts the Gold. A dragon can carry several titles from different regions it has troubled.',
      ],
    },
    tips: {
      heading: 'Using dragon names in a story',
      items: [
        'Reveal the true name late. Let characters use the spoken name and title for most of the story.',
        'Give an ancient dragon a four-syllable true name and a young one three.',
        'Let rival regions use different titles for the same dragon. It is a cheap way to show politics.',
        'If the dragon speaks, generate a few ordinary words in the editor from the same sounds, so its language matches its name.',
      ],
    },
    faq: [
      {
        q: 'Why do dragon names use y as a vowel?',
        a: 'It makes names look ancient on the page without making them harder to say. Remove it in the editor if you prefer a plainer spelling.',
      },
      {
        q: 'Can I generate only true names?',
        a: 'Generate more refreshes all three lists. For a long list of true names, open the sounds in the editor and generate words with four syllables in the Style tab.',
      },
      {
        q: 'Are these names from an existing book or game?',
        a: 'No. They are generated from the sound system on this page and follow only general fantasy habits for dragons.',
      },
    ],
  },

  alien: {
    title: 'Alien Name Generator: Names from a Non-Human Sound System | Conlang',
    description:
      'Generate alien names, species names and homeworlds from a sound system with glottal stops, tl, ts and long vowels that no human language uses together.',
    h1: 'Alien name generator',
    intro:
      'These alien names come from a sound system built to feel unfamiliar: glottal stops, lateral clusters and long vowels, combined in ways human languages rarely do. You get personal names, species names and homeworld designations.',
    summary: 'Names with glottal stops, tl and ts, plus species names and survey-style homeworld designations.',
    sound: {
      heading: 'Why these names sound alien',
      paragraphs: [
        'The sound system is the editor\'s Alien preset. Its consonants are the glottal stop (written as an apostrophe), x, q, kh, zh, tl, ts, ng, th and dh. Most of these are rare in English, and tl and ts can start a word, which English words almost never do. There are only three vowel qualities, a, i and u, but each has a long form (aa, ii, uu), so length matters: Qutl\'xii and Khuu\'khuu feel like they come from a different mouth.',
        'Syllables include CV and CVC, plus VCV and CVCV patterns that let vowels and consonants alternate across a whole word. The mix of very short and very long vowels gives the names an uneven rhythm on purpose.',
      ],
    },
    conventions: {
      heading: 'Personal names, species and worlds',
      paragraphs: [
        'A personal name is two roots joined by a glottal stop. The apostrophe is a sound here, a brief catch in the throat, not decoration. Species names add a collective ending, -ri, -oth, -ix or -aan, and often take "the" in front, the way humans would talk about them.',
        'Homeworld names pair a root with a designation a human survey crew might add, like Prime, Tertius or a numeral. That mix of alien root and human label is a quick way to show who drew the star charts.',
      ],
    },
    tips: {
      heading: 'Using alien names in science fiction',
      items: [
        'Decide whether humans can pronounce the names. If not, let human characters use a nickname and keep the real name for the alien\'s own scenes.',
        'Use the same species ending for every member of a culture and vary it only for outcasts.',
        'Name the alien homeworld with a root that also appears in a personal name, so it reads as their word for home.',
        'For a second species, open the sounds in the editor and swap the vowels; the contrast will be obvious.',
      ],
    },
    faq: [
      {
        q: 'What does the apostrophe mean?',
        a: 'It is a glottal stop, the catch in the middle of "uh-oh". The sound system treats it as a consonant.',
      },
      {
        q: 'Can I generate names for a specific alien species from a film or show?',
        a: 'No. Conlang does not translate or reproduce existing fictional languages. It makes new names from the sounds you choose.',
      },
      {
        q: 'How do I make the names easier to read?',
        a: 'Open the sounds in the editor, remove the apostrophe and the long vowels, and keep tl and ts. The names stay strange but read faster.',
      },
    ],
  },

  kingdom: {
    title: 'Kingdom Name Generator: Realms, Formal Titles and Capitals | Conlang',
    description:
      'Generate fantasy kingdom names, formal realm titles and capital cities from one sound system, so a whole map sounds like one region.',
    h1: 'Kingdom name generator',
    intro:
      'A kingdom name works best when its capital, its rulers and its rivers sound like they belong together. This generator builds realm names, formal titles and capital cities from one shared sound system.',
    summary: 'Realm names ending in -ia or -or, formal titles like Grand Duchy, and capital cities from the same sounds.',
    sound: {
      heading: 'Why these names sound like kingdoms',
      paragraphs: [
        'The sound system sits between soft and hard. It has the smooth v, l, r, n, m and th, the firm d, k, s and g, and the clusters br and dr, which give names a strong opening: Brior, Drinor, Bridara. The vowels are a, e, i, o and the diphthong ae. It leaves out u on purpose, which keeps realm names bright and easy to read on a map.',
        'Most syllables are CV, with CVC for weight and a lone vowel now and then. Roots are usually two syllables, and the endings make each name long enough to fill a map label without crowding it.',
      ],
    },
    conventions: {
      heading: 'Realms, formal names and capitals',
      paragraphs: [
        'Realm names add a land ending, -ia, -or, -and, -eth or -ara, to a root. These are the names people use in conversation. Formal names wrap a root in a form of rule: the Kingdom of, the Grand Duchy of, the Principality of. The form says how the place is governed, which is useful information for players before they ever arrive.',
        'Capital cities use their own endings, -dor, -athis, -um and -enhal, so a reader can tell a city from a realm by its sound alone. Because realms and capitals share one sound system, they always sound related, and you can pair any capital with any realm on this page.',
      ],
    },
    tips: {
      heading: 'Using kingdom names when you build a world',
      items: [
        'Give neighboring realms the same ending and distant ones different endings. The map will feel like it has history.',
        'Pick the formal style from how the realm is ruled: a March for a border province, a Dominion for a conquest.',
        'Name the capital first, then the realm, if the city is older than the kingdom around it.',
        'For a foreign empire, open the sounds in the editor and swap in harsher consonants from the dwarf or orc pages.',
      ],
    },
    faq: [
      {
        q: 'Can I generate a whole map of names from this page?',
        a: 'This page gives you realms, titles and capitals. For rivers, towns and regions, open the sounds in the editor and use the Names tab to generate place names from the same sounds.',
      },
      {
        q: 'Why do some formal names sound English?',
        a: 'The forms of rule, like Grand Duchy, are written in the reader\'s language. The realm name inside them comes from the sound system.',
      },
      {
        q: 'How is this different from the fantasy town generator?',
        a: 'Town names use English-style settlement endings like -ford and -thorpe. Kingdom names use invented endings, so they sound grander and more foreign.',
      },
    ],
  },

  'fantasy-town': {
    title: 'Fantasy Town Name Generator: Villages, Market Towns and More | Conlang',
    description:
      'Generate fantasy town and village names the way real ones formed: old roots plus settlement endings like -by, -thorpe and -ford, plus plain descriptive names.',
    h1: 'Fantasy town name generator',
    intro:
      'Real English place names are mostly old words that nobody understands anymore, with a settlement ending stuck on. This generator works the same way: invented roots from a sound system, plus the endings that turn a word into a village or a market town.',
    summary: 'Villages and market towns from invented roots plus endings like -thorpe and -ford, and descriptive names like Heronwell.',
    sound: {
      heading: 'Why these names sound like real places',
      paragraphs: [
        'The roots come from a plain sound system with sixteen consonants, including th and sh, and the vowels a, e, i, o, u and ea. Most syllables are closed (CVC), which is why roots like Tam, Kash and Shem sound like worn-down old words rather than invented ones. Roots are usually one syllable for villages and one or two for towns.',
        'The endings do the rest. Village names use -by, -ham, -thorpe, -wick and -ley, endings that in real English place names come from old words for a farm, a homestead or a clearing. Market towns use -ford, -bridge, -bury, -port and -minster, which point to a river crossing, a fort, a harbor or a church.',
      ],
    },
    conventions: {
      heading: 'Villages, market towns and descriptive names',
      paragraphs: [
        'Villages sometimes take Little or Upper in front, which in real naming marks a newer settlement split off from an older one. Market towns sometimes add Cross, for a market cross, or become Market plus a root. These prefixes are a cheap way to hint at history.',
        'Descriptive names are plain English compounds, like Heronwell or Foxmarsh. They suit newer settlements, or places named by travelers rather than locals. Mixing the three kinds on one map is realistic: old villages keep worn-down names, and new ones get names anyone can read.',
      ],
    },
    tips: {
      heading: 'Using town names in a campaign or novel',
      items: [
        'Put the -ford and -bridge towns on rivers and the -port towns on the coast. Players will start reading your map from the names.',
        'Use the same root for a village and a nearby town, such as Tamham and Tamford, to suggest one grew from the other.',
        'Save descriptive names for places that are new, temporary or named by outsiders.',
        'If your setting has its own language, open the sounds in the editor and replace the English endings with generated words.',
      ],
    },
    faq: [
      {
        q: 'Are these real place names?',
        a: 'No. The roots are generated, so the full names are new. The endings follow real patterns in English place names, which is why the results sound familiar.',
      },
      {
        q: 'Can I generate city names too?',
        a: 'The market town list suits cities as well. For capitals with an invented feel, try the kingdom name generator.',
      },
      {
        q: 'Why do some results sound a bit odd?',
        a: 'Real place names sound odd too, because their roots are old. If one does not fit, press Generate more; each batch is different.',
      },
    ],
  },
}
