'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { Language, LexiconEntry } from '@/lib/db/schema'
import { AuthModal } from './auth/AuthModal'
import { authClient } from '@/lib/auth-client'

type AuthUser = { id: string; email: string; name: string }
import {
  saveLanguage,
  updateLanguage,
  deleteLanguage,
  duplicateLanguage,
  createSlug,
  getLexiconEntries,
  importLexiconEntries,
} from '@/app/actions'
import { parseImportedLexicon, type ImportedLexiconEntry } from '@/lib/lexicon-import'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { EditorNavigation } from './EditorNavigation'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { Globe, Lock, Copy, Trash2, Menu, X, User as UserIcon, LogOut, Plus, ChevronUp } from 'lucide-react'
import { generateWords, LanguageDefinition } from '@/lib/generator'
import { starterFromSearch } from '@/lib/starter-sounds'
import { OverviewTab } from './tabs/OverviewTab'
import { PhonologyTab } from './tabs/PhonologyTab'
import { PhonotacticsTab } from './tabs/PhonotacticsTab'
import { OrthographyTab } from './tabs/OrthographyTab'
import { LexiconTab } from './tabs/LexiconTab'
import { SamplePhrasesTab } from './tabs/SamplePhrasesTab'
import { StyleTab } from './tabs/StyleTab'
import { NamesTab } from './tabs/NamesTab'
import { ScriptTab } from './tabs/ScriptTab'
import { MorphologyTab } from './tabs/MorphologyTab'
import { VersionHistoryTab } from './tabs/VersionHistoryTab'
import { PresetBrowser } from './PresetBrowser'
import { ShareDialog } from './ShareDialog'
import { CommunityPhrasesTab } from './tabs/CommunityPhrasesTab'
import { TextGeneratorTab } from './tabs/TextGeneratorTab'
import { Preset } from '@/lib/db/schema'
import { LanguageSelector } from './LanguageSelector'
import { SupportWidget } from './SupportWidget'
import { ArcWord, LoadingMark, Wordmark } from './BrandMotifs'

interface LanguageEditorProps {
  initialLanguages: Language[]
  user: AuthUser | null
}

const EMPTY_LANGUAGE: Partial<Language> = {
  name: '',
  seed: Math.floor(Math.random() * 2147483647),
  generatorVersion: '1.0.0',
  definition: {
    phonology: {
      consonants: [],
      vowels: [],
    },
    phonotactics: {
      syllableTemplates: [],
      forbiddenSequences: [],
    },
    orthography: {
      mappings: {},
    },
  },
}

// Drafts are keyed by localId, not seed, because the seed is user-editable.
// pendingLexicon holds imported entries until the draft is saved and has an id.
type Draft = Partial<Language> & { localId?: string; pendingLexicon?: ImportedLexiconEntry[] }

const newDraft = (): Draft => ({
  ...EMPTY_LANGUAGE,
  seed: Math.floor(Math.random() * 2147483647),
  localId: crypto.randomUUID(),
})

const withLocalId = (draft: Draft): Draft =>
  draft.localId ? draft : { ...draft, localId: crypto.randomUUID() }

export function LanguageEditor({ initialLanguages, user }: LanguageEditorProps) {
  const [languages, setLanguages] = useState(initialLanguages)
  const [currentLanguage, setCurrentLanguage] = useState<Draft | null>(null)
  const [localDrafts, setLocalDrafts] = useState<Draft[]>([])
  const [lexiconEntries, setLexiconEntries] = useState<LexiconEntry[]>([])
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [draftToDelete, setDraftToDelete] = useState<Draft | null>(null)
  // False until drafts are read on mount, so "no language" shows as loading, not as empty.
  const [ready, setReady] = useState(false)
  const starterRef = useRef<ReturnType<typeof starterFromSearch> | undefined>(undefined)
  // Load drafts from localStorage on mount
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after mount
    setReady(true)
    // Load all local drafts
    const draftsJson = localStorage.getItem('languageDrafts')
    let drafts: Draft[] = []
    if (draftsJson) {
      try {
        drafts = (JSON.parse(draftsJson) as Draft[]).map(withLocalId)
        setLocalDrafts(drafts)
        localStorage.setItem('languageDrafts', JSON.stringify(drafts))
      } catch (e) {
        console.error('Failed to parse drafts', e)
      }
    }
    
    // Also check for legacy single draft
    const legacyDraft = localStorage.getItem('languageDraft')
    if (legacyDraft && !draftsJson) {
      try {
        const parsed = JSON.parse(legacyDraft)
        if (parsed.name) {
          drafts = [withLocalId(parsed)]
          setLocalDrafts(drafts)
          localStorage.setItem('languageDrafts', JSON.stringify(drafts))
          localStorage.removeItem('languageDraft')
        }
      } catch (e) {
        console.error('Failed to parse legacy draft', e)
      }
    }
    
    // A link from a generator page (?preset= or ?names=) opens its sounds as a new, unnamed draft.
    // Existing drafts are untouched; it joins them only once the visitor names it.
    // Read once: Strict Mode runs this effect twice in development, after the query is already gone.
    if (starterRef.current === undefined) starterRef.current = starterFromSearch(window.location.search)
    const starter = starterRef.current
    if (starter) {
      const draft = newDraft()
      setCurrentLanguage({
        ...draft,
        seed: starter.seed ?? draft.seed,
        definition: { ...(EMPTY_LANGUAGE.definition as LanguageDefinition), ...starter.definition },
      })
      window.history.replaceState(null, '', window.location.pathname)
      return
    }

    // If user has saved languages, select the first one
    if (initialLanguages.length > 0) {
      setCurrentLanguage(initialLanguages[0])
      return
    }
    
    // If there are local drafts, select the first one
    if (drafts.length > 0) {
      setCurrentLanguage(drafts[0])
      return
    }
    
    // Otherwise, start with a fresh new language (no empty state)
    setCurrentLanguage(newDraft())
  }, [])

  // Save current language to local drafts when it changes (for unsaved languages)
  useEffect(() => {
    if (currentLanguage && !currentLanguage.id && currentLanguage.name) {
      // Update or add to local drafts
      // eslint-disable-next-line react-hooks/set-state-in-effect -- TODO: move autosave into the currentLanguage setters
      setLocalDrafts(prev => {
        const existingIndex = prev.findIndex(d => d.localId === currentLanguage.localId)
        let newDrafts: Draft[]
        if (existingIndex >= 0) {
          newDrafts = [...prev]
          newDrafts[existingIndex] = currentLanguage
        } else {
          newDrafts = [...prev, currentLanguage]
        }
        // Limit to 10 drafts
        newDrafts = newDrafts.slice(0, 10)
        localStorage.setItem('languageDrafts', JSON.stringify(newDrafts))
        return newDrafts
      })
    }
  }, [currentLanguage])

  // Load lexicon entries when language changes
  useEffect(() => {
    if (currentLanguage?.id && user) {
      getLexiconEntries(currentLanguage.id).then(setLexiconEntries).catch(console.error)
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- clear entries when no saved language is open
      setLexiconEntries([])
    }
  }, [currentLanguage?.id, user])

  const handleNewLanguage = () => {
    setCurrentLanguage(newDraft())
    setActiveTab('overview')
  }

  const handleSelectLanguage = async (lang: Language) => {
    setCurrentLanguage(lang)
    setActiveTab('overview')
    if (user) {
      const entries = await getLexiconEntries(lang.id)
      setLexiconEntries(entries)
    }
  }

  const handleDeleteDraft = (draft: Draft) => {
    const newDrafts = localDrafts.filter(d => d.localId !== draft.localId)
    setLocalDrafts(newDrafts)
    localStorage.setItem('languageDrafts', JSON.stringify(newDrafts))
    // If the deleted draft is open, switch away so autosave doesn't re-add it
    if (!currentLanguage?.id && currentLanguage?.localId === draft.localId) {
      if (newDrafts.length > 0) {
        setCurrentLanguage(newDrafts[0])
      } else {
        setCurrentLanguage(newDraft())
      }
    }
    toast.success('Draft deleted')
  }

  const handleSaveToLocal = () => {
    if (!currentLanguage?.name) return
    // Save current language to local drafts
    const existingIndex = localDrafts.findIndex(d => d.localId === currentLanguage.localId)
    let newDrafts: Draft[]
    if (existingIndex >= 0) {
      newDrafts = [...localDrafts]
      newDrafts[existingIndex] = currentLanguage
    } else {
      newDrafts = [...localDrafts, currentLanguage].slice(0, 10)
    }
    setLocalDrafts(newDrafts)
    localStorage.setItem('languageDrafts', JSON.stringify(newDrafts))
    toast.success('Saved to local storage')
  }

  const handleSaveToAccount = async () => {
    if (!currentLanguage?.name) return

    // If not logged in, show auth modal
    if (!user) {
      setShowAuthModal(true)
      return
    }

    setSaving(true)
    try {
      const definition = currentLanguage.definition as LanguageDefinition
      const seed = currentLanguage.seed || Math.floor(Math.random() * 2147483647)
      const generatorVersion = currentLanguage.generatorVersion || '1.0.0'

      if (currentLanguage.id) {
        // Update existing
        const updated = await updateLanguage(
          currentLanguage.id,
          currentLanguage.name,
          definition,
          seed,
          generatorVersion,
          currentLanguage.isPublic || false
        )
        if (updated) {
          setLanguages(prev => prev.map(l => (l.id === updated.id ? updated : l)))
          setCurrentLanguage(updated)
        }
      } else {
        // Create new
        const slug = await createSlug(currentLanguage.name)
        const created = await saveLanguage(
          currentLanguage.name,
          slug,
          definition,
          seed,
          generatorVersion,
          false
        )
        if (created) {
          if (currentLanguage.pendingLexicon?.length) {
            try {
              await importLexiconEntries(created.id, currentLanguage.pendingLexicon)
            } catch (error) {
              console.error('Lexicon import failed:', error)
              toast.error('Language saved, but its imported lexicon could not be added.')
            }
          }
          setLanguages(prev => [created, ...prev])
          setCurrentLanguage(created)
          localStorage.removeItem('languageDraft')
        }
      }
    } catch (error) {
      console.error('Save failed:', error)
      toast.error('Failed to save', { description: error instanceof Error ? error.message : 'Unknown error' })
    }
    setSaving(false)
  }

  const [profileOpen, setProfileOpen] = useState(false)
  const [displayName, setDisplayName] = useState(user?.name ?? '')
  const [savingProfile, setSavingProfile] = useState(false)

  const handleLogout = async () => {
    await authClient.signOut()
    window.location.reload()
  }

  const handleTogglePublic = async () => {
    if (!currentLanguage?.id || !user) return

    const definition = currentLanguage.definition as LanguageDefinition
    const seed = currentLanguage.seed || Math.floor(Math.random() * 2147483647)
    const generatorVersion = currentLanguage.generatorVersion || '1.0.0'

    const updated = await updateLanguage(
      currentLanguage.id!,
      currentLanguage.name || '',
      definition,
      seed,
      generatorVersion,
      !currentLanguage.isPublic
    )
    if (updated) {
      setLanguages(prev => prev.map(l => (l.id === updated.id ? updated : l)))
      setCurrentLanguage(updated)
    }
  }

  const handleDelete = async () => {
    if (!currentLanguage?.id || !user) return

    try {
      await deleteLanguage(currentLanguage.id)
      setLanguages(prev => prev.filter(l => l.id !== currentLanguage.id))
      setCurrentLanguage(null)
      toast.success('Language deleted')
    } catch (error) {
      console.error('Delete failed:', error)
      toast.error('Failed to delete language')
    }
  }

  const handleDuplicate = async () => {
    if (!currentLanguage?.id || !user) return

    setSaving(true)
    try {
      const duplicated = await duplicateLanguage(currentLanguage.id)
      if (duplicated) {
        setLanguages(prev => [duplicated, ...prev])
        setCurrentLanguage(duplicated)
      }
    } catch (error) {
      console.error('Duplicate failed:', error)
      toast.error('Failed to duplicate language')
    }
    setSaving(false)
  }

  const handleExport = () => {
    if (!currentLanguage) return

    const exportData = {
      name: currentLanguage.name,
      seed: currentLanguage.seed,
      generator_version: currentLanguage.generatorVersion,
      definition: currentLanguage.definition,
      lexicon: lexiconEntries,
    }

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${currentLanguage.name || 'language'}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleImport = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'application/json'
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (!file) return

      try {
        const text = await file.text()
        const data = JSON.parse(text)
        const pendingLexicon = parseImportedLexicon(data.lexicon)

        if (user) {
          // Import as new language
          const imported: Draft = {
            localId: crypto.randomUUID(),
            name: `${data.name} (Imported)`,
            seed: data.seed || Math.floor(Math.random() * 2147483647),
            generatorVersion: data.generator_version || data.generatorVersion || '1.0.0',
            definition: data.definition,
            pendingLexicon,
          }
          setCurrentLanguage(imported)
          setActiveTab('overview')
        } else {
          // Import as local draft
          const imported: Draft = {
            localId: crypto.randomUUID(),
            name: data.name,
            seed: data.seed || Math.floor(Math.random() * 2147483647),
            generatorVersion: data.generator_version || data.generatorVersion || '1.0.0',
            definition: data.definition,
            pendingLexicon,
          }
          setCurrentLanguage(imported)
          setActiveTab('overview')
        }

        if (pendingLexicon.length > 0) {
          const count = pendingLexicon.length === 1 ? '1 lexicon entry' : `${pendingLexicon.length} lexicon entries`
          toast(`${count} will be added when you save this language.`)
        }
      } catch (error) {
        console.error('Import failed:', error)
        toast.error('Failed to import: invalid JSON file')
      }
    }
    input.click()
  }

  const updateDefinition = (updates: Partial<LanguageDefinition>) => {
    setCurrentLanguage(prev => ({
      ...prev,
      definition: {
        ...(prev?.definition as LanguageDefinition),
        ...updates,
      },
    }))
  }

  const handleAddToLexicon = async (entries: Array<{ gloss: string; phonemic: string; orthographic: string }>) => {
    if (!currentLanguage?.id || !user) {
      // For local draft, just show an alert
      toast('Save your language first to add entries to the lexicon.')
      return
    }

    try {
      const { createLexiconEntry } = await import('@/app/actions')
      const newEntries: LexiconEntry[] = []
      
      for (const entry of entries) {
        const created = await createLexiconEntry(
          currentLanguage.id,
          entry.gloss,
          undefined, // part of speech
          entry.phonemic,
          entry.orthographic
        )
        if (created) {
          newEntries.push(created)
        }
      }
      
      setLexiconEntries(prev => [...prev, ...newEntries])
    } catch (error) {
      console.error('Failed to add entries to lexicon:', error)
      toast.error('Failed to add some entries to the lexicon.')
    }
  }

  const handleApplyPreset = (preset: Preset) => {
    if (!currentLanguage) return

    const content = preset.content as Partial<LanguageDefinition>
    
    switch (preset.type) {
      case 'phonology':
        updateDefinition({ phonology: content as LanguageDefinition['phonology'] })
        break
      case 'phonotactics':
        updateDefinition({ phonotactics: content as LanguageDefinition['phonotactics'] })
        break
      case 'morphology':
        updateDefinition({ morphology: content as LanguageDefinition['morphology'] })
        break
      case 'full':
        // Apply all parts of the preset
        setCurrentLanguage(prev => ({
          ...prev,
          definition: {
            ...(prev?.definition as LanguageDefinition),
            ...content,
          },
        }))
        break
    }
    
    setActiveTab('overview')
  }

  // Onboarding gets a wider, two-column layout on large screens; the other views stay at reading width.
  const currentDef = (currentLanguage?.definition || {}) as LanguageDefinition
  const isOnboarding =
    activeTab === 'overview' &&
    !((currentDef.phonology?.consonants?.length ?? 0) > 0 || (currentDef.phonology?.vowels?.length ?? 0) > 0)

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-card border-b px-4 py-3 flex items-center justify-between">
        <Link href="/" className="rounded-sm">
          <Wordmark />
        </Link>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 z-40 mt-14"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Single Left Sidebar */}
      <div className={cn(
        "w-64 border-r bg-card flex flex-col z-50",
        "fixed md:relative",
        "h-[calc(100vh-3.5rem)] md:h-full",
        "transition-transform duration-200 ease-in-out",
        mobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
        "top-14 md:top-0"
      )}>
        {/* Logo & Header - Hidden on mobile since we have the mobile header */}
        <div className="p-4 border-b hidden md:block">
          <Link href="/" className="mb-3 block rounded-sm">
            <Wordmark />
          </Link>
          <LanguageSelector
            currentLanguage={currentLanguage}
            savedLanguages={languages}
            localDrafts={localDrafts}
            onSelectLanguage={(lang) => {
              setCurrentLanguage(lang)
              setActiveTab('overview')
            }}
            onNewLanguage={handleNewLanguage}
            onDeleteDraft={setDraftToDelete}
          />
        </div>
        {/* Mobile: Language selector at top */}
        <div className="p-3 border-b md:hidden">
          <LanguageSelector
            currentLanguage={currentLanguage}
            savedLanguages={languages}
            localDrafts={localDrafts}
            onSelectLanguage={(lang) => {
              setCurrentLanguage(lang)
              setActiveTab('overview')
            }}
            onNewLanguage={handleNewLanguage}
            onDeleteDraft={setDraftToDelete}
            onMobileClose={() => setMobileMenuOpen(false)}
          />
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto p-3">
          <EditorNavigation activeTab={activeTab} onTabChange={(tab) => { setActiveTab(tab); setMobileMenuOpen(false); }} />

          {/* My Languages */}
          {user && languages.length > 0 && (
            <div className="mt-4 pt-4 border-t">
              <h3 className="font-semibold mb-2 text-xs text-muted-foreground uppercase tracking-wide px-2">
                My Languages
              </h3>
              <div className="space-y-1">
                {languages.map(lang => (
                  <Button
                    key={lang.id}
                    onClick={() => handleSelectLanguage(lang)}
                    variant={currentLanguage?.id === lang.id ? 'secondary' : 'ghost'}
                    size="sm"
                    className={cn(
                      'w-full justify-start h-auto py-1.5 px-2',
                      currentLanguage?.id === lang.id && 'bg-secondary'
                    )}
                  >
                    <div className="flex flex-col items-start w-full">
                      <div className="font-medium text-sm truncate w-full">{lang.name}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                      {lang.isPublic ? <><Globe className="h-3 w-3" /> Public</> : <><Lock className="h-3 w-3" /> Private</>}
                    </div>
                    </div>
                  </Button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-3 border-t space-y-2 bg-muted/30">
          <div className="flex gap-1">
            <Button onClick={handleImport} variant="outline" className="flex-1 text-xs" size="sm">
              Import
            </Button>
            <Button
              onClick={handleExport}
              variant="outline"
              className="flex-1 text-xs"
              size="sm"
              disabled={!currentLanguage}
            >
              Export
            </Button>
          </div>

          <div className="flex gap-1">
            <Button
              onClick={handleSaveToLocal}
              disabled={!currentLanguage?.name}
              className="flex-1"
              variant="outline"
              size="sm"
            >
              Save Local
            </Button>
            <Button
              onClick={handleSaveToAccount}
              disabled={saving || !currentLanguage?.name}
              className="flex-1"
              variant="default"
              size="sm"
            >
              {saving ? 'Saving…' : 'Save'}
            </Button>
          </div>

          {user && currentLanguage?.id && (
            <TooltipProvider delayDuration={300}>
              <div className="flex gap-1">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      onClick={handleTogglePublic}
                      className="flex-1"
                      variant="outline"
                      size="sm"
                      aria-label={currentLanguage.isPublic ? 'Make private' : 'Make public'}
                    >
                      {currentLanguage.isPublic ? <Lock className="h-4 w-4" /> : <Globe className="h-4 w-4" />}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>{currentLanguage.isPublic ? 'Make private' : 'Make public'}</TooltipContent>
                </Tooltip>
                <ShareDialog
                  languageSlug={currentLanguage.slug || null}
                  languageName={currentLanguage.name || 'My Language'}
                  isPublic={currentLanguage.isPublic || false}
                  onTogglePublic={handleTogglePublic}
                />
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      onClick={handleDuplicate}
                      disabled={saving}
                      variant="outline"
                      size="sm"
                      aria-label="Duplicate language"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Duplicate language</TooltipContent>
                </Tooltip>
                <AlertDialog>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-destructive"
                          aria-label="Delete language"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                    </TooltipTrigger>
                    <TooltipContent>Delete language</TooltipContent>
                  </Tooltip>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>
                        Delete &ldquo;{currentLanguage.name || 'this language'}&rdquo;?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        This permanently deletes the language and its lexicon. This can&apos;t be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={handleDelete}
                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      >
                        Delete
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </TooltipProvider>
          )}

          <SupportWidget isLoggedIn={!!user} />

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                className="flex w-full items-center gap-2 rounded-lg bg-background p-2 text-left hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <UserIcon className="h-4 w-4 text-primary" />
                </span>
                <span className="flex-1 truncate text-sm font-medium">{user.email}</span>
                <ChevronUp className="h-4 w-4 shrink-0 text-muted-foreground" />
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="start" className="w-[var(--radix-dropdown-menu-trigger-width)]">
                <div className="border-b px-2 py-2 text-sm [overflow-wrap:anywhere]">
                  {displayName && <p className="font-medium">{displayName}</p>}
                  <p className="text-muted-foreground">{user.email}</p>
                </div>
                <DropdownMenuItem onSelect={() => setProfileOpen(true)} className="py-2.5">
                  <UserIcon /> Profile settings
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={handleLogout} className="py-2.5">
                  <LogOut /> Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button 
              onClick={() => setShowAuthModal(true)} 
              variant="outline" 
              className="w-full"
              size="sm"
            >
              <UserIcon className="h-4 w-4 mr-2" />
              Create Account
            </Button>
          )}
        </div>
      </div>

      {/* Main Editor */}
      <div className="flex flex-1 flex-col overflow-y-auto p-4 md:p-6 pt-16 md:pt-6">
        {currentLanguage ? (
          <div className={cn('mx-auto w-full space-y-4', isOnboarding ? 'flex max-w-6xl flex-1 flex-col' : 'max-w-5xl')}>
            {/* Only show header name when not in onboarding mode */}
            {(() => {
              if (isOnboarding) return null
              
              return (
                <div>
                  <label htmlFor="language-name" className="sr-only">Language name</label>
                  <Input
                    id="language-name"
                    type="text"
                    value={currentLanguage.name || ''}
                    onChange={(e) =>
                      setCurrentLanguage(prev => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Name your language"
                    className="h-auto border-none px-0 text-2xl font-semibold tracking-tight shadow-none md:text-2xl placeholder:font-normal"
                  />
                  {currentLanguage.slug && currentLanguage.isPublic && typeof window !== 'undefined' && (
                    <div className="text-sm text-muted-foreground mt-1">
                      <a
                        href={`/l/${currentLanguage.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        {window.location.origin}/l/{currentLanguage.slug}
                      </a>
                    </div>
                  )}
                </div>
              )
            })()}

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <OverviewTab
                language={currentLanguage}
                onUpdate={setCurrentLanguage}
                onNavigate={setActiveTab}
                onAddToLexicon={
                  user && currentLanguage.id
                    ? async (words) => {
                        const newEntries = words.map((w, i) => ({
                          id: `temp-${Date.now()}-${i}`,
                          languageId: currentLanguage.id!,
                          gloss: '',
                          partOfSpeech: null,
                          phonemicForm: w.phonemic,
                          orthographicForm: w.orthographic,
                          tags: [],
                          notes: null,
                          createdAt: new Date(),
                          updatedAt: new Date(),
                        }))
                        setLexiconEntries(prev => [...prev, ...newEntries])
                        setActiveTab('lexicon')
                      }
                    : undefined
                }
              />
            )}

            {activeTab === 'phonology' && (
              <PhonologyTab
                definition={(currentLanguage.definition || {}) as LanguageDefinition}
                onUpdate={updateDefinition}
              />
            )}

            {activeTab === 'phonotactics' && (
              <PhonotacticsTab
                definition={(currentLanguage.definition || {}) as LanguageDefinition}
                onUpdate={updateDefinition}
              />
            )}

            {activeTab === 'orthography' && (
              <OrthographyTab
                definition={(currentLanguage.definition || {}) as LanguageDefinition}
                onUpdate={updateDefinition}
              />
            )}

            {activeTab === 'lexicon' && (
              <LexiconTab
                languageId={currentLanguage.id}
                entries={lexiconEntries}
                onEntriesChange={setLexiconEntries}
                user={user}
                onSignIn={() => setShowAuthModal(true)}
              />
            )}

            {activeTab === 'phrases' && (
              <SamplePhrasesTab
                definition={(currentLanguage.definition || {}) as LanguageDefinition}
                lexiconEntries={lexiconEntries}
                seed={currentLanguage.seed || 0}
                onAddToLexicon={(entries) => {
                  const newEntries = entries.map((e, i) => ({
                    id: `temp-phrase-${Date.now()}-${i}`,
                    languageId: currentLanguage.id || '',
                    gloss: e.gloss,
                    partOfSpeech: null,
                    phonemicForm: e.phonemic,
                    orthographicForm: e.orthographic,
                    tags: [],
                    notes: 'Added from Sample Phrases',
                    createdAt: new Date(),
                    updatedAt: new Date(),
                  }))
                  setLexiconEntries(prev => [...prev, ...newEntries])
                  setActiveTab('lexicon')
                }}
              />
            )}

            {activeTab === 'style' && (
              <StyleTab
                definition={(currentLanguage.definition || {}) as LanguageDefinition}
                onUpdate={updateDefinition}
                seed={currentLanguage.seed || 0}
              />
            )}

            {activeTab === 'names' && (
              <NamesTab
                definition={(currentLanguage.definition || {}) as LanguageDefinition}
                onUpdate={updateDefinition}
                seed={currentLanguage.seed || 0}
                onAddToLexicon={(entries) => {
                  const newEntries = entries.map((e, i) => ({
                    id: `temp-name-${Date.now()}-${i}`,
                    languageId: currentLanguage.id || '',
                    gloss: e.gloss,
                    partOfSpeech: 'proper noun',
                    phonemicForm: e.phonemic,
                    orthographicForm: e.orthographic,
                    tags: ['name'],
                    notes: 'Generated name',
                    createdAt: new Date(),
                    updatedAt: new Date(),
                  }))
                  setLexiconEntries(prev => [...prev, ...newEntries])
                  setActiveTab('lexicon')
                }}
              />
            )}

            {activeTab === 'script' && (
              <ScriptTab
                definition={(currentLanguage.definition || {}) as LanguageDefinition}
                onUpdate={updateDefinition}
              />
            )}

            {activeTab === 'grammar' && (
              <MorphologyTab
                definition={(currentLanguage.definition || {}) as LanguageDefinition}
                onUpdate={updateDefinition}
              />
            )}

            {activeTab === 'history' && (
              <VersionHistoryTab
                languageId={currentLanguage.id || null}
                isAuthenticated={!!user}
                onRestore={() => window.location.reload()}
                onSignIn={() => setShowAuthModal(true)}
              />
            )}

            {activeTab === 'presets' && (
              <PresetBrowser
                definition={(currentLanguage.definition || {}) as LanguageDefinition}
                isAuthenticated={!!user}
                onApplyPreset={handleApplyPreset}
              />
            )}

            {activeTab === 'community' && (
              <CommunityPhrasesTab
                isAuthenticated={!!user}
              />
            )}

            {activeTab === 'generator' && (
              <TextGeneratorTab
                definition={(currentLanguage.definition || {}) as LanguageDefinition}
                lexiconEntries={lexiconEntries}
                seed={currentLanguage.seed || 12345}
                onAddToLexicon={handleAddToLexicon}
              />
            )}
          </div>
        ) : (
          ready ? (
            <section className="max-w-xl space-y-5 py-16">
              <h1 className="text-3xl font-semibold tracking-tight">No language open</h1>
              <p className="text-muted-foreground">Open one from the menu, or start a new one and see what its sounds make.</p>
              <Button onClick={handleNewLanguage}>
                <Plus className="h-4 w-4" />
                New language
              </Button>
              <ArcWord word="veyran" className="h-9 text-primary" />
            </section>
          ) : (
            <LoadingMark label="Loading the editor…" className="py-24" />
          )
        )}
      </div>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />

      <Dialog open={profileOpen} onOpenChange={setProfileOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Profile settings</DialogTitle>
            <DialogDescription className="[overflow-wrap:anywhere]">{user?.email}</DialogDescription>
          </DialogHeader>
          <form className="space-y-3" onSubmit={async (event) => {
            event.preventDefault()
            const name = String(new FormData(event.currentTarget).get('name')).trim()
            if (!name) return toast.error('Enter a display name')
            setSavingProfile(true)
            try {
              const { error } = await authClient.updateUser({ name })
              if (error) return toast.error(error.message || 'Could not save your name')
              setDisplayName(name)
              setProfileOpen(false)
              toast.success('Display name saved')
            } catch {
              toast.error('Could not save your name')
            } finally {
              setSavingProfile(false)
            }
          }}>
            <Label htmlFor="display-name">Display name</Label>
            <Input id="display-name" name="name" autoComplete="name" required maxLength={100} defaultValue={displayName} disabled={savingProfile} />
            <Button type="submit" disabled={savingProfile}>{savingProfile ? 'Saving…' : 'Save changes'}</Button>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!draftToDelete} onOpenChange={(open) => !open && setDraftToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete draft &ldquo;{draftToDelete?.name}&rdquo;?</AlertDialogTitle>
            <AlertDialogDescription>
              This removes the draft from this browser. This can&apos;t be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => draftToDelete && handleDeleteDraft(draftToDelete)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
