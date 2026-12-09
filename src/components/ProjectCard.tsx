import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'
import { ProjectVisual } from './ProjectVisual'

export function ProjectCard({ project }: { project: Project }) {
  const hasLive = Boolean(project.liveDemo)
  const hasGithub = Boolean(project.github)

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/60 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/50">
      <Link to={`/projects/${project.slug}`} className="block overflow-hidden" aria-label={project.title}>
        <ProjectVisual
          image={project.image}
          title={project.title}
          className="aspect-[16/10] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[11px] tracking-widest text-accent uppercase">{project.category}</p>
        <h3 className="mt-2 text-lg font-semibold text-bone">
          <Link to={`/projects/${project.slug}`} className="transition-colors hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-mist">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((t) => (
            <span key={t} className="rounded border border-line bg-ink/60 px-2 py-0.5 font-mono text-[11px] text-fog">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-4 border-t border-line pt-4">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-bone transition-colors hover:text-accent"
          >
            {project.featured ? 'View Case Study' : 'View Project'}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          {hasGithub && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-mist transition-colors hover:text-bone"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
          )}
          {hasLive && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-mist transition-colors hover:text-bone"
            >
              Live Demo
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
