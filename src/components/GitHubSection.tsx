import { ArrowUpRight } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import { site } from '../data/site'

export function GitHubSection() {
  const gh = site.socials.github
  if (!gh.url) return null

  return (
    <section id="github" className="content-section">
      <div className="container-x">
        <a
          href={gh.url}
          target="_blank"
          rel="noreferrer"
          className="group relative block overflow-hidden rounded-3xl border border-line bg-surface/40 p-8 hover:border-accent/40 md:p-14"
        >
          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/25 bg-accent-soft text-accent">
                <GithubIcon className="h-7 w-7" />
              </div>
              <h2 className="section-title">GitHub</h2>
              <p className="mt-3 max-w-md text-base leading-relaxed text-mist">
                Building, experimenting, learning and occasionally breaking things.
              </p>
              <p className="mt-2 font-mono text-sm text-mist">@{gh.handle}</p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-6 py-3 text-sm font-semibold text-bone group-hover:border-accent/60 group-hover:text-accent">
              View GitHub
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </a>
      </div>
    </section>
  )
}
