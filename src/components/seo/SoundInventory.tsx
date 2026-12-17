import { Phonemic } from '@/components/BrandMotifs'
import type { LanguageDefinition } from '@/lib/generator'
import { templateShares } from '@/lib/name-generators'

/** The sounds and syllable shapes a generated sample actually used, as a definition list. */
export function SoundInventory({
  definition,
  children,
}: {
  definition: LanguageDefinition
  /** Extra <dt>/<dd> rows, such as the name patterns a page adds. */
  children?: React.ReactNode
}) {
  const { phonology, phonotactics, generationStyle } = definition
  const favored = [...(generationStyle?.preferredConsonants ?? []), ...(generationStyle?.preferredVowels ?? [])]
  return (
    <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[10rem_1fr]">
      <dt className="text-sm text-muted-foreground">Consonants ({phonology?.consonants.length ?? 0})</dt>
      <dd>
        <Phonemic>{phonology?.consonants.join(' ')}</Phonemic>
      </dd>
      <dt className="text-sm text-muted-foreground">Vowels ({phonology?.vowels.length ?? 0})</dt>
      <dd>
        <Phonemic>{phonology?.vowels.join(' ')}</Phonemic>
      </dd>
      <dt className="text-sm text-muted-foreground">Syllable shapes</dt>
      <dd className="font-mono text-sm">
        {templateShares(phonotactics?.syllableTemplates ?? [])
          .map(s => `${s.template} ${s.percent}%`)
          .join(' · ')}
      </dd>
      {favored.length > 0 && (
        <>
          <dt className="text-sm text-muted-foreground">Picked more often</dt>
          <dd>
            <Phonemic>{favored.join(' ')}</Phonemic>
          </dd>
        </>
      )}
      {generationStyle?.commonEndings?.length ? (
        <>
          <dt className="text-sm text-muted-foreground">Favorite endings</dt>
          <dd className="font-mono text-sm">{generationStyle.commonEndings.map(e => `-${e}`).join(' ')}</dd>
        </>
      ) : null}
      {phonotactics?.forbiddenSequences.length ? (
        <>
          <dt className="text-sm text-muted-foreground">Never together</dt>
          <dd className="font-mono text-sm">{phonotactics.forbiddenSequences.join(' ')}</dd>
        </>
      ) : null}
      {children}
    </dl>
  )
}
