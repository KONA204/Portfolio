import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GithubIcon } from './BrandIcons'
import { featuredProject } from '../data/projects'
import { ProjectVisual } from './ProjectVisual'
import { Reveal } from './Reveal'

const pipeline = [
  'Handwriting Image',
  'Image Preprocessing',
  'Feature Extraction',
  'Deep Learning Model',
  'Similarity Analysis',
  'Verification Result',
]

export function FeaturedProject() {
  return (
    <section id="featured" className="relative scroll-mt-20 py-20 md:py-28">
      <div className="container-x">
        <Reveal className="mb-12 md:mb-16">
          <p className="mb-3 font-mono text-xs tracking-widest text-accent uppercase">04 · Featured</p>
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-bone text-balance sm:text-4xl md:text-5xl">
            The final-year project.
          </h2>
        </Reveal>

        <div className="overflow-hidden rounded-3xl border border-line-strong bg-surface/40">
          <Reveal>
            <ProjectVisual
              image={featuredProject.image}
              title={featuredProject.title}
              className="aspect-[16/8] md:aspect-[21/8]"
            />
          </Reveal>

          <div className="grid gap-10 p-6 md:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div>
              <p className="font-mono text-xs tracking-widest text-accent uppercase">
                {featuredProject.category}
              </p>
              <h3 className="mt-3 text-2xl font-semibold leading-snug text-bone text-balance md:text-3xl">
                {featuredProject.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-mist md:text-lg">
                {featuredProject.longDescription}
              </p>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {featuredProject.technologies.map((t) => (
                  <span key={t} className="rounded border border-line bg-ink/60 px-2.5 py-1 font-mono text-xs text-fog">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to={`/projects/${featuredProject.slug}`}
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
                >
                  Read the Case Study
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                {featuredProject.github && (
                  <a
                    href={featuredProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-6 py-3 text-sm font-semibold text-bone transition-colors hover:border-accent/60 hover:text-accent"
                  >
                    <GithubIcon className="h-4 w-4" />
                    GitHub
                  </a>
                )}
                {featuredProject.liveDemo && (
                  <a
                    href={featuredProject.liveDemo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-6 py-3 text-sm font-semibold text-bone transition-colors hover:border-accent/60 hover:text-accent"
                  >
                    Live Demo
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-ink-2/60 p-6">
              <p className="mb-5 font-mono text-xs tracking-widest text-mist uppercase">
                Verification Pipeline
              </p>
              <ol className="space-y-0">
                {pipeline.map((step, i) => (
                  <li key={step}>
                    <div className="flex items-center gap-3 py-1.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent-soft font-mono text-xs text-accent">
                        {i + 1}
                      </span>
                      <span className="font-mono text-sm text-fog">{step}</span>
                    </div>
                    {i < pipeline.length - 1 && (
                      <span className="ml-3.5 block h-3 w-px bg-line-strong" />
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
