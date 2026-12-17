import { ArrowUpRight } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import { site } from '../data/site'
import { SectionHeading } from './SectionHeading'

export function GitHubSection() {
  const gh = site.socials.github
  if (!gh.url) return null

  return (
    <section id="github" className="content-section">
      <div className="container-x">
        <a href={gh.url} target="_blank" rel="noreferrer" className="group block">
          <SectionHeading eyebrow={`@${gh.handle}`} title="GitHub" revealTitleOnly />
          <div className="item-surface flex flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-0 items-start gap-3">
              <GithubIcon className="mt-1 size-6 shrink-0 text-bone" aria-hidden="true" />
              <p className="body-copy">Building, experimenting, learning and occasionally breaking things.</p>
            </div>
            <span className="text-action text-bone group-hover:underline">
              View GitHub <ArrowUpRight className="size-4" aria-hidden="true" />
            </span>
          </div>
        </a>
      </div>
    </section>
  )
}
