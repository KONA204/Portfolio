import { useEffect } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { GithubIcon } from '../components/BrandIcons'
import { getAllProjects, getProject } from '../data/projects'
import { ProjectVisual } from '../components/ProjectVisual'
import { SectionHeading } from '../components/SectionHeading'
import { prefetchProjectCover } from '../components/projectCoverSources'
import type { Project } from '../data/projects'
import { NotFound } from './NotFound'

function PipelineCard({ steps }: { steps: string[] }) {
  return (
    <div className="item-surface item-stack">
      <h2 className="item-title">System Architecture</h2>
      <ol>
        {steps.map((step, i) => (
          <li key={step}>
            <div className="flex items-center gap-3 py-1.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent-soft meta-text text-accent">
                {i + 1}
              </span>
              <span className="body-copy">{step}</span>
            </div>
            {i < steps.length - 1 && <span className="ml-3.5 block h-3 w-px bg-line-strong" />}
          </li>
        ))}
      </ol>
    </div>
  )
}

function RelatedProject({ project, from }: { project: Project; from: string }) {
  return (
    <Link
      to={`/projects/${project.slug}`}
      onPointerEnter={() => prefetchProjectCover(project.slug)}
      onPointerDown={() => prefetchProjectCover(project.slug)}
      onFocus={() => prefetchProjectCover(project.slug)}
      state={{ focusPage: true, projectFrom: from }}
      className="related-project item-surface group"
    >
      <ProjectVisual project={project} className="aspect-[16/10] rounded-xl" />
      <p className="eyebrow mt-4">{project.category}</p>
      <h3 className="item-title mt-2">{project.title}</h3>
    </Link>
  )
}

export function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>()
  const project = slug ? getProject(slug) : undefined
  const { state } = useLocation()
  const navigate = useNavigate()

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
    <main className="detail-page">
      <div className="container-x">
        <Link
          to="/#projects"
          onClick={(event) => {
            if (state?.fromGallery && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
              event.preventDefault()
              navigate(-1)
            }
          }}
          className="text-action text-mist"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to projects
        </Link>

        <div className="project-page-intro item-surface">
          <p className="eyebrow mt-8">{project.category}</p>
          <h1 className="detail-title mt-2">
            {project.title}
          </h1>
          {project.disclaimer && (
            <p className="mt-4 inline-block rounded-lg border border-line bg-surface/60 px-3 py-2 meta-text text-mist">
              {project.disclaimer}
            </p>
          )}
          <p className="body-copy mt-8">{project.longDescription}</p>

          {(project.github || project.liveDemo) && (
            <div className="mt-5 flex flex-wrap items-center gap-4">
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" className="action-primary">
                  <GithubIcon className="size-4" /> Source Code
                </a>
              )}
              {project.liveDemo && (
                <a href={project.liveDemo} target="_blank" rel="noreferrer" className="text-action">
                  Live Demo <ArrowUpRight className="action-icon size-4" />
                </a>
              )}
            </div>
          )}

          <ProjectVisual
            project={project}
            eager
            expanded
            className="project-page-cover rounded-xl"
          />
        </div>

        <div className={project.caseStudy ? 'detail-content mt-8' : 'mt-8'}>
          {project.caseStudy && (
            <div className="min-w-0">
              <div className="section-stack">
                {project.caseStudy.map((section) => {
                  const isArchitecture = section.heading === 'System Architecture'
                  if (isArchitecture) return null
                  return (
                    <section key={section.heading} className="item-stack">
                      <h2 className="item-title">{section.heading}</h2>
                      {section.body.map((p, i) => (
                        <p key={i} className="body-copy">
                          {p}
                        </p>
                      ))}
                      {section.list && section.list.length > 0 && (
                        <ul className="item-list">
                          {section.list.map((item) => (
                            <li
                              key={item}
                              className="body-copy"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  )
                })}
              </div>
            </div>
          )}

          {(project.technologies.length > 0 || pipelineSection) && (
            <aside className={project.caseStudy ? 'lg:sticky lg:top-24 lg:self-start' : 'max-w-3xl'}>
              <div className="item-stack">
                <div className="item-surface item-stack">
                  <h2 className="item-title">Technology</h2>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((t) => (
                      <span key={t} className="meta-text">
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
          )}
        </div>

        <section className="related-section">
          <SectionHeading eyebrow="Projects" title="More projects" />
          <div className="item-grid item-grid-even">
            {others.slice(0, 3).map((related) => <RelatedProject key={related.slug} project={related} from={project.slug} />)}
          </div>
        </section>
      </div>
    </main>
  )
}
