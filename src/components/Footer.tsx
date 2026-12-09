import { Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GithubIcon, LinkedinIcon, XIcon } from './BrandIcons'
import { site } from '../data/site'
import { CommandPalette } from './CommandPalette'

export function Footer() {
  const socials = [
    { key: 'github', icon: GithubIcon },
    { key: 'linkedin', icon: LinkedinIcon },
    { key: 'twitter', icon: XIcon },
  ] as const

  return (
    <footer className="relative border-t border-line">
      <div className="container-x py-14 md:py-20">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <p className="font-mono text-sm font-semibold tracking-[0.28em] text-bone">
              {site.name.toUpperCase()}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-mist">
              Software Engineer building digital experiences with code & design.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <CommandPalette />
              <a
                href={`mailto:${site.email}`}
                aria-label="Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-mist transition-colors hover:border-accent/60 hover:text-accent"
              >
                <Mail className="h-4 w-4" />
              </a>
              {socials.map(({ key, icon: Icon }) => {
                const s = site.socials[key]
                if (!s?.url) return null
                return (
                  <a
                    key={key}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-mist transition-colors hover:border-accent/60 hover:text-accent"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-x-12 gap-y-2.5" aria-label="Footer">
            <Link to="/" className="text-sm text-mist transition-colors hover:text-accent">Home</Link>
            <Link to="/#about" className="text-sm text-mist transition-colors hover:text-accent">About</Link>
            <Link to="/#skills" className="text-sm text-mist transition-colors hover:text-accent">Skills</Link>
            <Link to="/#projects" className="text-sm text-mist transition-colors hover:text-accent">Projects</Link>
            <Link to="/#experience" className="text-sm text-mist transition-colors hover:text-accent">Experience</Link>
            <Link to="/#contact" className="text-sm text-mist transition-colors hover:text-accent">Contact</Link>
          </nav>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-mist">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="font-mono text-xs text-mist">Built with React & Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  )
}
