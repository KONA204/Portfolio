import { ArrowUpRight } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import { site } from '../data/site'
import { Reveal } from './Reveal'

export function GitHubSection() {
  const gh = site.socials.github
  if (!gh.url) return null

  return (
    <section id="github" className="relative scroll-mt-20 py-20 md:py-28">
      <div className="container-x">
        <Reveal>
          <a
            href={gh.url}
            target="_blank"
            rel="noreferrer"
            className="group relative block overflow-hidden rounded-3xl border border-line bg-surface/40 p-8 transition-colors hover:border-accent/40 md:p-14"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl transition-opacity group-hover:opacity-100" />
            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div>
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/25 bg-accent-soft text-accent">
                  <GithubIcon className="h-7 w-7" />
                </div>
                <h2 className="text-2xl font-semibold tracking-tight text-bone md:text-4xl">GitHub</h2>
                <p className="mt-3 max-w-md text-base leading-relaxed text-mist">
                  Building, experimenting, learning and occasionally breaking things.
                </p>
                <p className="mt-2 font-mono text-sm text-mist">@{gh.handle}</p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-6 py-3 text-sm font-semibold text-bone transition-colors group-hover:border-accent/60 group-hover:text-accent">
                View GitHub
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
