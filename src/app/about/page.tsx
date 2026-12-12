import type { Metadata } from 'next'
import Link from 'next/link'
import { AboutLine, ArcDivider, Phonemic, Wordmark } from '@/components/BrandMotifs'

const title = 'About Conlang: the free conlang maker by Corey Haines'
const description =
  'Why Corey Haines made Conlang, the free conlang maker for constructed languages, what the name means, and his other apps and hobby projects.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/about' },
  openGraph: { title, description, url: 'https://conlang.app/about', siteName: 'Conlang', type: 'website' },
}

const RELATED_PROJECTS = [
  { href: 'https://benchtobot.com/', name: 'Bench to Bot', description: 'from first print to first robot' },
  { href: 'https://listadoapp.com/', name: 'Listado', description: 'shared restaurant and bar lists for couples' },
  { href: 'https://pokerbankrolltracker.com/', name: 'River', description: 'a poker bankroll tracker for iPhone' },
]

const linkClass = 'text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-primary'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto flex min-h-screen max-w-3xl flex-col space-y-12 px-4 py-8">
        <nav className="flex items-center justify-between gap-4">
          <Link href="/" className="rounded-sm" aria-label="Conlang editor">
            <Wordmark />
          </Link>
        </nav>

        <header className="space-y-3">
          <h1 className="text-5xl font-semibold tracking-tight text-balance">About Conlang</h1>
          <p className="text-muted-foreground">
            A free conlang maker. Define sounds, generate words and names, design a script, and share your constructed
            language.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight">The name</h2>
          <p>
            <span className="font-semibold">conlang</span> <Phonemic>ˈkɒn.læŋ</Phonemic> <i>n.</i> a language made on
            purpose. It&apos;s short for constructed language: Esperanto, Klingon, and Tolkien&apos;s Sindarin are all
            conlangs.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight">Why I made it</h2>
          <p>
            Ever since I learned that Tolkien created The Lord of the Rings to support a language he invented, I&apos;ve
            been fascinated by conlangs. I made my own, Vetazi, in a few hours and wrote up{' '}
            <a href="https://corey.co/blog/how-to-make-your-own-language" className={linkClass}>
              how to make your own language
            </a>
            . Conlang started as one of my fun experiments, and it makes that process interactive: define your sounds,
            generate words, and test how your language sounds.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight">Who makes it</h2>
          <p>
            I&apos;m Corey Haines. I run Conversion Factory, a marketing agency for B2B SaaS companies, and I write Swipe
            Files, a newsletter where I break down real-world marketing strategies. I also build software on the side
            because I can&apos;t help myself, and some projects, like Conlang, are just for fun. You can read more about
            me at{' '}
            <a href="https://corey.co/" className={linkClass}>
              corey.co
            </a>
            , along with{' '}
            <a href="https://corey.co/projects" className={linkClass}>
              everything I&apos;ve built
            </a>
            .
          </p>
          <p>
            I follow my curiosity until it turns into a blog post or a business. Sometimes it turns into a project like
            this one.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight">More apps &amp; hobby projects</h2>
          <ul className="list-disc space-y-1 pl-5">
            {RELATED_PROJECTS.map((project) => (
              <li key={project.href}>
                <a href={project.href} className={linkClass}>
                  {project.name}
                </a>
                : {project.description}
              </li>
            ))}
          </ul>
        </section>

        <footer className="mt-auto space-y-6 pt-4">
          <ArcDivider />
          <AboutLine />
        </footer>
      </div>
    </div>
  )
}
