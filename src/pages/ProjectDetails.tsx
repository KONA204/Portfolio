import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { GithubIcon } from '../components/BrandIcons'
import { getAllProjects, getProject } from '../data/projects'
import { ProjectVisual } from '../components/ProjectVisual'
import { Reveal } from '../components/Reveal'
import { NotFound } from './NotFound'

function PipelineCard({ steps }: { steps: string[] }) {
  return (
    <div className="rounded-2xl border border-line bg-ink-2/60 p-6">
      <p className="mb-5 font-mono text-xs tracking-widest text-mist uppercase">System Architecture</p>
      <ol>
        {steps.map((step, i) => (
          <li key={step}>
            <div className="flex items-center gap-3 py-1.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent-soft font-mono text-xs text-accent">
                {i + 1}
              </span>
              <span className="font-mono text-sm text-fog">{step}</span>
            </div>
            {i < steps.length - 1 && <span className="ml-3.5 block h-3 w-px bg-line-strong" />}
          </li>
        ))}
      </ol>
    </div>
  )
}

export function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>()
  const project = slug ? getProject(slug) : undefined

  useEffect(() => {
    if (!project) return

    document.title = `${project.title} — Emmanuel Idowu`

    const description = document.querySelector('meta[name="description"]')
    description?.setAttribute('content', project.description)

    let ogTitle = document.querySelector('meta[property="og:title"]')
    if (!ogTitle) {
      ogTitle = document.createElement('meta')
      ogTitle.setAttribute('property', 'og:title')
      document.head.appendChild(ogTitle)
    }
    ogTitle.setAttribute('content', `${project.title} — Emmanuel Idowu`)

    let ogDescription = document.querySelector('meta[property="og:description"]')
    if (!ogDescription) {
      ogDescription = document.createElement('meta')
      ogDescription.setAttribute('property', 'og:description')
      document.head.appendChild(ogDescription)
    }
    ogDescription.setAttribute('content', project.description)

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', `https://emmanuelidowu.dev/projects/${project.slug}`)
  }, [project])

  if (!project) return <NotFound />

  const others = getAllProjects().filter((p) => p.slug !== project.slug)
  const pipelineSection = project.caseStudy?.find((s) => s.heading === 'System Architecture')

  return (
    <main className="pt-28 pb-20 md:pt-36">
      <div className="container-x">
        <Reveal>
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 font-mono text-sm text-mist transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to projects
          </Link>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="mt-8 font-mono text-xs tracking-widest text-accent uppercase">{project.category}</p>
          <h1 className="mt-3 max-w-4xl text-3xl font-bold leading-tight tracking-tight text-bone text-balance sm:text-4xl md:text-5xl">
            {project.title}
          </h1>
          {project.disclaimer && (
            <p className="mt-4 inline-block rounded-lg border border-line bg-surface/60 px-3 py-1.5 font-mono text-xs text-mist">
              {project.disclaimer}
            </p>
          )}
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-mist">{project.longDescription}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <ProjectVisual image={project.image} title={project.title} className="aspect-[16/9] rounded-2xl md:aspect-[21/9]" />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="min-w-0">
            {project.caseStudy ? (
              <div className="space-y-12">
                {project.caseStudy.map((section) => {
                  const isArchitecture = section.heading === 'System Architecture'
                  if (isArchitecture) return null
                  return (
                    <section key={section.heading}>
                      <h2 className="mb-4 text-2xl font-semibold tracking-tight text-bone">{section.heading}</h2>
                      {section.body.map((p, i) => (
                        <p key={i} className="mb-4 text-base leading-relaxed text-mist md:text-lg">
                          {p}
                        </p>
                      ))}
                      {section.list && section.list.length > 0 && (
                        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                          {section.list.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2.5 rounded-xl border border-line bg-surface/60 px-4 py-3 text-sm text-fog"
                            >
                              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  )
                })}
              </div>
            ) : (
              <div className="rounded-2xl border border-line bg-surface/60 p-8 text-center">
                <p className="text-lg font-medium text-bone">Full case study coming soon.</p>
                <p className="mt-2 text-sm text-mist">
                  This project is currently documented at a high level. Reach out if you'd like to see it in detail.
                </p>
              </div>
            )}

            <Reveal className="mt-12">
              <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-surface/60 p-6">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-accent-2"
                  >
                    <GithubIcon className="h-4 w-4" />
                    Source Code
                  </a>
                )}
                {project.liveDemo && (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-6 py-3 text-sm font-semibold text-bone transition-colors hover:border-accent/60 hover:text-accent"
                  >
                    Live Demo
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                <Link
                  to="/#projects"
                  className="ml-auto inline-flex items-center gap-2 font-mono text-sm text-mist transition-colors hover:text-accent"
                >
                  More projects
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="space-y-6">
              <div className="rounded-2xl border border-line bg-surface/60 p-6">
                <p className="mb-4 font-mono text-xs tracking-widest text-mist uppercase">Technology</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <span key={t} className="rounded-lg border border-line bg-ink/60 px-3 py-1.5 font-mono text-xs text-fog">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {pipelineSection && pipelineSection.list && (
                <PipelineCard steps={pipelineSection.list} />
              )}
            </div>
          </aside>
        </div>

        <section className="mt-20">
          <h2 className="mb-8 text-2xl font-semibold tracking-tight text-bone">More projects</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.slice(0, 3).map((p) => (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                className="group rounded-2xl border border-line bg-surface/60 p-4 transition-colors hover:border-accent/50"
              >
                <ProjectVisual image={p.image} title={p.title} className="aspect-[16/10] rounded-xl" />
                <p className="mt-4 font-mono text-[11px] tracking-widest text-accent uppercase">{p.category}</p>
                <h3 className="mt-1.5 font-semibold text-bone transition-colors group-hover:text-accent">{p.title}</h3>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
