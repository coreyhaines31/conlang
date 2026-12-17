import Link from 'next/link'
import type { ReactNode } from 'react'
import { AboutLine, ArcDivider, Wordmark } from '@/components/BrandMotifs'
import { NAME_GENERATORS } from '@/lib/name-generators'
import { breadcrumbJsonLd, GUIDE_URL, LANGUAGE_GENERATOR_PAGES } from '@/lib/seo'
import { JsonLd } from './JsonLd'

export const linkClass = 'underline decoration-border underline-offset-4 transition-colors hover:decoration-primary'

/** Every generator page and the guide, for the home page and page footers. */
export function GeneratorLinks({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="grid gap-8 sm:grid-cols-2">
        <div className="space-y-2">
          <h3 className="text-sm font-semibold">
            <Link href="/names" className={linkClass}>
              Fantasy name generators
            </Link>
          </h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-muted-foreground">
            {NAME_GENERATORS.map(g => (
              <li key={g.slug}>
                <Link href={`/names/${g.slug}`} className={linkClass}>
                  {g.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-2">
          <h3 className="text-sm font-semibold">Language generators</h3>
          <ul className="space-y-1 text-sm text-muted-foreground">
            {LANGUAGE_GENERATOR_PAGES.map(p => (
              <li key={p.path}>
                <Link href={p.path} className={linkClass}>
                  {p.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={GUIDE_URL} className={linkClass}>
                How to make your own language
              </a>{' '}
              (Corey&apos;s guide)
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

/** Breadcrumb trail, visible and as BreadcrumbList structured data. The last item is the current page. */
export function Breadcrumbs({ items }: { items: Array<{ name: string; path: string }> }) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-x-2">
          {items.map((item, i) => (
            <li key={item.path} className="flex items-center gap-x-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i < items.length - 1 ? (
                <Link href={item.path} className={linkClass}>
                  {item.name}
                </Link>
              ) : (
                <span aria-current="page" className="text-foreground">
                  {item.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbJsonLd(items)} />
    </>
  )
}

/** Header, reading-width column and footer for the generator pages. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto flex min-h-screen max-w-3xl flex-col space-y-12 px-4 py-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="rounded-sm" aria-label="Conlang home">
            <Wordmark />
          </Link>
          <nav className="flex items-center gap-4 whitespace-nowrap text-sm">
            <Link href="/names" className={linkClass}>
              Name generators
            </Link>
            <Link href="/language-generator" className={`hidden sm:inline ${linkClass}`}>
              Language generator
            </Link>
            <Link
              href="/"
              className="rounded-md bg-primary px-3 py-1.5 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Open the editor
            </Link>
          </nav>
        </header>
        <main className="flex-1 space-y-12">{children}</main>
        <footer className="space-y-6 pt-4">
          <ArcDivider />
          <GeneratorLinks />
          <AboutLine />
        </footer>
      </div>
    </div>
  )
}

/** The call to action every generator page ends its sample with. */
export function EditorCta({ href, title, body }: { href: string; title: string; body: string }) {
  return (
    <section className="flex flex-col items-start justify-between gap-4 rounded-lg border bg-card p-5 sm:flex-row sm:items-center">
      <div className="space-y-1">
        <h2 className="font-semibold">{title}</h2>
        <p className="text-sm text-muted-foreground">{body}</p>
      </div>
      <Link
        href={href}
        className="shrink-0 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Open in the editor
      </Link>
    </section>
  )
}
