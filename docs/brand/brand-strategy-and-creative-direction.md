# Conlang: brand strategy and creative direction

*December 2026 · Status: options for Corey to pick from · Docs only, nothing built yet*
*Companion: [`brand-motifs.html`](./brand-motifs.html) (open it in a browser) and its screenshot [`brand-motifs.png`](./brand-motifs.png)*

## TL;DR

- **Emotional target:** the quiet thrill of the first word in a language nobody has ever spoken. *Wonder* (a private world is starting), *authorship* (it's mine, it's deliberate), and *ease* (a workbench, not a textbook).
- **Muses:** Tolkien's Tengwar drafting sheets, a calligrapher's ruled practice page, the Oxford dictionary entry, and the IPA chart.
- **Recommended concept: Constructed Letter.** The logo's four arcs become a construction kit for glyphs, icons, dividers and the loader, all drawn stroke by stroke. It turns what the product makes (sounds → words → letters) into the decoration.
- **Palette:** keep today's umber `#644A40` (action) and sand `#FFDFB5` (selection) on warm paper `#FAF8F5` with ink `#1F1B18`. Status colors appear only for status.
- **Type:** Inter for everything, Noto Sans Mono for sounds and IPA. Both cover the full IPA set; the Geist that ships today doesn't, and isn't even applied.
- **Motifs:** the arc script (a word written in logo strokes), the cup-and-cap divider, `/slashes/` around sounds, and the dictionary footer line. None of them appear inside the editor's forms.

---

## 1. Strategy

### Depth and method

This is a **heavy Evolution**. The name, the four-arc mark, the umber and sand colors, and the Remotion OG card are real equity worth keeping. What's missing is a motif, a type decision and a point of view. Corey couldn't be interviewed, so I answered the discovery questions myself from the repo, the live site and PR #80. This is a **provisional read for Corey to react to**, not his own emotional truth. Every answer below is an assumption he can overturn.

### Assumptions (answered from the repo, not from Corey)

| Question | My answer | Source |
|---|---|---|
| What is it really for? | Giving a fantasy or sci-fi world a language that sounds consistent, without a linguistics degree. | README, presets (Elvish, Orcish, Alien), placeholders "Eldarin, Klingon, Dothraki" |
| Who is it for? | A worldbuilder: a novelist, a D&D game master, a game designer. About 30, writes on a laptop at night, has read Tolkien's appendices, knows what a phoneme is roughly but has never used an IPA chart. A smaller group of hobby linguists uses "Full Control". | Onboarding offers "Quick Start" vs "For linguists and detailed worldbuilders" |
| The "before" | Staring at a list of made-up names that all sound like the same English with apostrophes. Or opening a conlang textbook and closing it on page 3. | Product framing: "instant feedback", "no signup" |
| The real antagonist | Not competitors. It's the textbook: the feeling that inventing a language takes a degree and a year. | |
| Competitors | Vulgar (vulgarlang.com: dense form, generic web 2.0), Awkwords (a 2010 utility page), Lexicon/Gen tools on zompist.com (plain HTML), PolyGlot (Java desktop). | Category knowledge; not confirmed by Corey |
| Business model | Free, local-first, optional account. The editor is the homepage. | `page.tsx`, metadata |

### Competitive visual landscape

The category is either **utility-plain** (zompist, Awkwords: grey HTML forms, Times New Roman) or **fantasy costume** (parchment, Celtic knots, blackletter on conlang wikis and Vulgar's marketing). Nobody occupies **crafted and modern but still literate**: the feel of a good type foundry's specimen page or a well-made notebook. The trend default to escape is the 2025 shadcn SaaS look: rounded bordered cards, tinted icon chips, Title Case headings, sparkles for "generate". Conlang's editor currently sits in that default (see the audit).

### Attribute spectrums (my placements)

| Spectrum | Placement | Why |
|---|---|---|
| Natural ↔ Engineered | 40% natural | Languages are organic; the tool is precise. Warm paper, not glass. |
| Refined ↔ Sturdy | 65% refined | Fine strokes, hairline rules, but not delicate: it's a workbench. |
| Warm ↔ Cool | 75% warm | Umber, sand, paper. Never blue-grey SaaS. |
| Playful ↔ Serious | 45% playful | Wonder is allowed; jokes and mascots are not. |
| Loud ↔ Quiet | 80% quiet | The user's language is the loud thing. The brand frames it. |
| Vintage ↔ Futuristic | 40% vintage | Lineage of dictionaries and scripts, drawn with modern geometry. No parchment. |
| Handmade ↔ Systematic | 50/50 | That tension *is* the brand: a script built from a strict kit, written by a hand. |

### Emotional target (Big Three)

1. **Wonder, like the first page of a new notebook in a language you just invented.** Rejects: dark hacker UIs, neon, anything that feels like a dashboard.
2. **Authorship, like signing a letter in your own hand.** The user's words, glyphs and names are always the largest, best-set thing on the screen. Rejects: stock fantasy art, a brand that competes with the user's content.
3. **Ease, like a well-organised workbench rather than a textbook.** Rejects: IPA-chart-first onboarding, Latin grammar terms before they're needed, serif-heavy academic pages.

### Muses and what we steal

| Muse | Stealable cue, at render fidelity | Must carry? |
|---|---|---|
| Tolkien's Tengwar drafting sheets | Letters assembled from a small kit of stems and bowls; the visible logic that one stroke means one thing; brown ink on cream paper | Yes: the arc script and icon construction |
| A calligrapher's ruled practice page | The faint baseline under each word; strokes that appear in writing order; the nib's even weight | Yes: the baseline under written words, stroke-order animation |
| The Oxford dictionary entry | Headword, then `/pronunciation/`, then italic *n.*, then a definition. Tight, quiet hierarchy in one line | Yes: the footer line and the share page header |
| The IPA chart | A grid where position means something; the user's chosen sounds stand out from the ones they didn't pick | Partial: used inside the Sound System tab, not as brand decoration |

### Concepts

1. **Constructed Letter (recommended).** Muses: Tengwar sheets, the calligrapher's page. The four arcs of the logo (cup, cap, left, right) plus a stem and a bar are a construction kit. Every generated word can be "written" in a script built from that kit; icons, the divider and the loader use the same strokes. It wins because it comes from the brand's own mark (nobody can copy it), it performs the product's job (sounds → words → letters), and it keeps the umber and sand equity, so the editor needs touches, not a rebuild.
2. **Reference Grammar.** Muses: the Oxford entry, descriptive grammars, rubricated manuscripts. EB Garamond on vellum, section marks in rubric red, glossed sentences. It's the most grown-up and literate option and borrows the most from PR #80. It lost because serif and vellum slow down a dense form-filling tool, it reads academic to worldbuilders (it fights *ease*), and the rubric red collides with error states.
3. **Sound Chart.** Muse: the IPA chart as a lit board. Dark slate, chalk text, one teal "lit" color; cells light up as you pick sounds, and rows of cells form the dividers, icons and footer. It shows the product most directly. It lost because it reverses the light app and drops the umber, the chart intimidates the majority who don't know IPA (it fights *ease*), and dark "control board" aesthetics are drifting into the AI-tool cliché.

### Latitude

- **Fixed:** the four-arc mark; umber as the only action color; sand as the selection color; Inter + Noto Sans Mono; `/slashes/` around anything that's a sound; the user's content as the largest thing on screen.
- **Flexible:** the arc script's glyph assignments (can be redrawn freely); OG cards, social posts and launch moments may go full-bleed umber or set a word huge in the arc script; dark mode can lean warmer.
- **Off-limits:** parchment textures, runes, dragons, blackletter, Celtic knots (fantasy costume); sparkles or "magic" iconography for deterministic generation; gradient blobs; emoji in UI; the arc script inside form fields, tables or anything users must read quickly.
- **Flex test:** a piece that drops the fonts and colors still counts as on-brand if it shows a user-made word being written, stroke by stroke, on a baseline.

---

## 2. What the name and logo give us

- **The name.** "Conlang" is the community's own word: a *con*structed *lang*uage. It's a common noun, so it reads as a dictionary headword. That makes the entry format `conlang /ˈkɒn.læŋ/ n. a language made on purpose` a native brand line, not a gimmick. "Constructed" also says built from parts, which is exactly what the four-arc kit does.
- **The logo.** Four separate arcs (`public/conlang-icon.svg`): a cup hanging from the top, a cap rising from the bottom, and two arcs pushing in from the sides. It reads as a glyph from an unknown script, or four phonemes converging on one point. Its strokes are even-weight (5 units in a 38×48 box) with flat ends. That gives the system its stroke weight (2px at 24px icons), its end style (flat/square for icons; round for the hand-written script), and its four primitives.
- **What's missing.** No wordmark lockup beyond "Conlang" in the system sans; no clear-space rule; favicon and OG are fine.

---

## 3. AI-slop audit (current editor and public pages)

Checked against `origin/development` code and conlang.app on 2026-12-08.

| Trope | Where | Replacement |
|---|---|---|
| Everything wrapped in rounded bordered cards | Onboarding steps 1 and 2, "What You Can Build", every section of `/l/[slug]` (`OverviewTab.tsx`, `l/[slug]/page.tsx`) | Open sections on the paper ground, separated by a hairline rule or the cup-and-cap divider (once per page). Cards only for things that are objects (a word, a glyph, a preset). |
| Tinted icon chips (icon in a `bg-primary/10` circle or square) | Quick Start / Full Control, the 2×2 "What You Can Build" grid | Arc-kit icons at 24px in ink, no chip. Let a written word or a sample do the explaining instead. |
| 2×2 feature grid with identical icon + title + line | "What You Can Build" | Cut. Replace with the live sample: sounds in, words out, written in the arc script. |
| Four identical stat cards | After a preset: "12 Consonants / 8 Vowels / 4 Syllable Types / 0 Words Generated" | One inline line in mono: `12 consonants · 8 vowels · 4 syllable shapes`, next to the language name. |
| Numbered step circles | Onboarding "1", "2" in filled umber circles | Plain numerals in the margin, or drop numbering (there are only two steps). |
| Identical heading rhythm on every block | `CardTitle` + `CardDescription` everywhere, Title Case ("Choose Your Approach", "Explore all the features available to you") | Sentence case. One heading level per section; descriptions only when they add information. |
| Filler copy | "bring your language to life", "Explore all the features available to you", "Perfect for beginners or quick projects" | Concrete lines: "Every language starts with a handful of sounds." |
| Emoji as icons | `✏️ Draw Glyphs` (ScriptTab), `✨ Generate with AI` (GlyphCanvas), `❓🐛✨` support categories, `✓ Copied!` | Arc-kit icons or no icon. Plain text "Copied". |
| Sparkles for "Generate" | Generate Words button (`Sparkles` icon) and the OG card | Generation is deterministic, not AI. Use the "words" arc icon. Keep sparkles nowhere. |
| Default theme leftovers | Dark-mode `--sidebar-primary` is a stock blue `#1d4ed8`; chart tokens unused; Geist is loaded in `layout.tsx` but the body uses the system stack | Token set below. Load Inter and Noto Sans Mono, drop Geist. |
| Off-palette callout | Yellow-bordered "Name your language (optional)" box on the overview | Inline field with the language name set large, no box. |
| Low-contrast states | Disabled "Save" ~2.7:1; destructive `#e54d2e` text on the page 3.7:1 and white on it 3.9:1 | Disabled states use the rule and ink-3 tokens with a label; error `#B3261E` (6.2:1 on paper, 6.5:1 with white). |
| Generic OG fallback | `og-image.svg` (used by `/l/*` routes via layout metadata): slate gradient, centered icon, system-ui | A per-language card: the language name, its sounds in `/slashes/`, and one word written in the arc script. |
| Debug data first on the share page | `/l/[slug]` opens with "Seed" and "Generator Version" | Lead with the language name as a headword, then sample words and the script; seed goes to a footnote. |

Not present, checked: eyebrow labels above headings, gradient blobs in the app, placeholder logo rows, testimonial strips, centered three-card grids. The editor's tropes are the card-and-chip kind, not the landing-page kind.

---

## 4. Design tokens (Constructed Letter)

### Color

Contrast ratios are WCAG 2.x, computed from the hex values.

| Role | Token | Hex | Contrast |
|---|---|---|---|
| Ground | `paper` | `#FAF8F5` | — |
| Sunk (sidebar, footer) | `paper-sunk` | `#F3EFEA` | — |
| Raised (inputs, word lists) | `surface` | `#FFFFFF` | — |
| Text | `ink` | `#1F1B18` | 16.1 on paper · 14.9 on sunk |
| Secondary text | `ink-2` | `#5F5650` | 6.8 on paper · 7.2 on white · 6.3 on sunk |
| Tertiary (large text, icons, slashes only) | `ink-3` | `#8A8079` | 3.6 on paper · 3.9 on white |
| Control edge (inputs, outline buttons) | `edge` | `#8F857D` | 3.4 on paper · 3.6 on white (meets 3:1 non-text) |
| Decorative rule | `rule` | `#E4DED7` | 1.3, never the only boundary of a control |
| **Action (primary)** | `umber-500` | `#644A40` | white on it 8.1 · as text on paper 7.6 |
| Action hover | `umber-600` | `#553E35` | white on it 9.9 |
| Action active | `umber-700` | `#46332B` | white on it 11.9 |
| Action tint (selected row) | `umber-100` | `#F1E9E4` | umber-500 on it 6.8 |
| Action support | `umber-300` | `#B49C91` | decorative only |
| Selection | `sand-300` | `#FFDFB5` | `#582D1D` on it 9.1 · ink on it 13.4 |
| Selection text | `sand-900` | `#582D1D` | 10.7 on sand-100 `#FFF4E5` |
| Sand deep (links on paper, optional) | `sand-700` | `#8A5A2B` | 5.5 on paper |

Status colors, reserved for status. They never decorate.

| Status | Text/icon | Tint | Contrast |
|---|---|---|---|
| Error | `#B3261E` | `#FCEBE8` | 6.2 on paper · 5.7 on tint · white on it 6.5 |
| Success | `#2E6B47` | `#E7F3EC` | 6.0 on paper · 5.6 on tint |
| Warning | `#8A5A00` | `#FFF3D6` | 5.6 on paper · 5.4 on tint |
| Info | `#2F5B8A` | `#E8EFF7` | 6.6 on paper · 6.1 on tint |

Dark mode (keep it warm): ground `#171412`, surface `#201C19`, text `#F2EDE8` (15.8), text-2 `#B8AEA6` (8.4 on ground, 7.8 on surface), control edge `#7A6F67` (3.8), action flips to sand `#FFDFB5` with `#2B1F1A` text (12.5). Replace the stray blue `--sidebar-primary`.

Rule: umber appears on the one primary button per view, the active nav item's text (on sand), focus rings, and the arc script. Nowhere else.

### Typography

- **Inter** (variable, OFL, Google Fonts) for all UI and headings. Weights 400, 500, 600 only; no 700. Turn on `cv11` (single-storey a) and `ss01` for open digits.
- **Noto Sans Mono** (OFL) for every phoneme, IPA string, seed and the `/slashes/`. Both faces cover the full IPA set (checked against ˈ ˌ ː ɒ æ ŋ θ ð ʃ ʒ ɹ ɾ ə ɛ ɔ ʊ ɪ ʁ χ ħ ʔ). Geist and Geist Mono miss 15 of those 21; JetBrains Mono, Plex Mono and Roboto Mono miss most too.
- Sentence case everywhere. Italic only for part-of-speech marks and glosses.

| Role | Size / line height | Weight | Tracking |
|---|---|---|---|
| Display (empty state, share page headword) | 40 / 44 | 600 | −0.035em |
| H1 (view title) | 30 / 36 | 600 | −0.03em |
| H2 (section) | 20 / 28 | 600 | −0.02em |
| H3 (group) | 16 / 24 | 600 | −0.01em |
| Body | 15 / 24 | 400 | 0 |
| Small / help | 13 / 20 | 400 | 0 |
| Label | 13 / 18 | 500 | 0 |
| Word (generated, lexicon) | 18 / 24 | 600 | −0.01em |
| Sound (mono) | 15 / 24 | 400 | 0 |
| Sound large (charts) | 20 / 28 | 400 | 0.01em |

### Shape, space, depth

- **Radius:** 4px (chips, swatches, tags), 6px (buttons, inputs, nav items), 10px (dialogs, popovers, the app frame on marketing images). No pills, no 16px+.
- **Spacing:** 4px base; use 4, 8, 12, 16, 24, 32, 48, 64. Sections in a view sit 48 apart; groups 24; fields 16.
- **Borders:** 1px `rule` for separators; 1px `edge` for inputs and outline buttons; 2px umber focus ring with 2px offset.
- **Shadows:** none on cards. One for floating layers only: `0 0 0 1px #E4DED7, 0 12px 32px -16px rgba(70,51,43,.35)` (warm, never black).

### Motion

- Character: written, not bounced. Things appear in stroke order and settle; nothing springs.
- Easing `cubic-bezier(.2,0,0,1)` for entry; `cubic-bezier(.4,0,.2,1)` for state changes.
- Durations: 120ms hover/press, 200ms state change, 480ms per written glyph with a 70ms stroke stagger, 2.4s loader loop.
- Loader appears only after 200ms (PR #80's rule, kept).
- `prefers-reduced-motion: reduce`: no stroke drawing, no loops. Everything renders fully drawn.

### Iconography

- Custom set built from the kit: cup, cap, left arc, right arc, stem, bar. 24px grid, 2px stroke, square caps, no fills, no tinted chips. One icon = one concept: Sounds (stem + two widening arcs), Words (cup over two text lines), Script (stem through a cup), Grammar (cap with a crossed stem).
- Lucide stays for pure utility (chevrons, close, copy, trash, menu) at the same 2px weight. No sparkles anywhere.

---

## 5. Visual system

- **Composition.** The editor keeps its sidebar + main layout. The main column is a 12-column grid at max 960px; the user's content gets the widest lane. Views vary their structure: the overview is one wide column; Sound System is a two-column chart + output; Lexicon is a full-width table. No view is a stack of same-size cards.
- **Pattern and texture.** One motif system: the **ruled baseline** and the **cup-and-cap line**. The baseline sits under any written word (arc script or a glyph from the user's script). The cup-and-cap line is the section divider, once per view at most, at `ink-3`. No grain, no dot grids, no gradients.
- **The arc script.** Each phoneme maps to two kit strokes; vowels are small marks. It's a brand device, not a feature, and it's always marked as a sample. Where it appears: the first-impression sample, empty states, the loader (the mark itself writing), OG cards and the share page header. It never appears in inputs, tables or anything the user must parse.
- **Illustration.** None beyond the arc script and the user's own glyphs. The user's script is the illustration.
- **Photography.** None. Deliberately: any photo would compete with the user's world.
- **How the motif repeats.** Mark (4 strokes) → loader (the 4 strokes writing) → icons (the strokes rearranged) → arc script (words written in the strokes) → divider (strokes in a line) → footer (the mark plus the dictionary entry). One kit, six scales.

---

## 6. "Marketing site" guidance (the editor is the homepage)

- **First impression (hero).** Replace "Create Your Language" + two approach cards with: one line ("Every language starts with a handful of sounds."), one supporting sentence, then a live sample: the Elvish sounds in `/slashes/`, five real words (`suvo, iraef, wadhar, awind, saerai`, seed 7), each written in the arc script as it appears. Primary button "Start a language"; outline button "Choose sounds yourself". The name field comes after the first preset pick, not before.
- **Section rhythm.** At most three blocks on the first screen: the line, the sample, the actions. Then a single divider and the preset row as text buttons. No feature grid.
- **Show, don't tell.** The sample *is* the pitch. The share page shows the user's language set as a dictionary entry with its words written in the user's own script, or in the arc script when they haven't drawn one.
- **Empty states.** "No language open", one line, the primary button, and a written sample word (Veyran). Loading: the mark writing its four strokes, with text, after 200ms.
- **Header.** Mark + "Conlang" + `/ˈkɒn.læŋ/` in `ink-2` mono (PR #80's wordmark, kept).
- **Footer.** One line: `conlang /ˈkɒn.læŋ/ n. a language made on purpose. Free to build here, and yours to share.` with Help, GitHub, and the domain at the right.
- **Animation principles.** Animate writing, not layout. One written sample on load; replay only on request. Nothing loops except the loader.

---

## 7. What PR #80 got right, and how to rework it

PR #80 (`feature/brand-motifs`) is good prior art and most of it survives.

- **Keep:** the inline four-path mark in `currentColor`; the `/ˈkɒn.læŋ/` wordmark; the dictionary "about" line; the 200ms delayed loader with reduced-motion handling; real generator output instead of lorem; fixing the false "Select a language" flash.
- **Change:** the loader pulses opacity on filled shapes. Under Constructed Letter it should draw centerline strokes (`stroke-dashoffset`), as in `brand-motifs.html`. The `LanguageSample` line (`/l r n m th dh …/ + /a e i o u …/ → /suvo/ …`) is clever but reads as a formula; render the words as rows with the arc script instead. The empty state is still a centered stack of mark, heading, button, sample and footer; trim it to heading, line, button, one written word.
- **Add:** the type change (Inter + Noto Sans Mono, drop Geist), the token set above, the arc-kit icons replacing tinted chips, and the audit fixes.
- **If Corey picks Reference Grammar** instead, PR #80's slashes and dictionary line become the center of the system; most of it stays as is, and the type changes to EB Garamond + Noto Sans.
- **If Corey picks Sound Chart,** PR #80's motifs mostly don't apply; the rework starts in the Sound System tab.

Suggested order once a motif is picked: tokens and fonts first (one PR, no layout change), then the first impression and empty states (rework PR #80 there), then icons, then the share page and OG card.

---

## 8. Open questions for Corey

1. **Which motif:** 1 Constructed Letter (recommended), 2 Reference Grammar, or 3 Sound Chart?
2. **Keep umber and sand?** Option 1 keeps them; 2 and 3 replace them.
3. **Switch to Inter + Noto Sans Mono and drop Geist?** It's a fix as much as a taste call: IPA glyphs fall back to system fonts today.
4. **How far does the arc script go?** My call: samples, empty states, loader, share page and OG only. Should a user be able to adopt it as a starter script for their own language?
5. **Is my read of the audience right?** I assumed worldbuilders first and hobby linguists second. If linguists matter more, Sound Chart gets stronger.
6. **Reorder onboarding?** My recommendation puts the sample and presets before the name field. That changes the flow, not only the look.
