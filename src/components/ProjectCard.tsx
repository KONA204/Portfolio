import { ArrowUpRight } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'
import { useProjectOrigin } from '../hooks/useProjectTransition'
import { prefetchProjectCover } from './projectCoverSources'
import { ProjectVisual } from './ProjectVisual'

export function ProjectCard({ project }: { project: Project }) {
  const origin = useProjectOrigin()

  return (
    <article className="project-card" data-work-reveal>
      <Link to={`/projects/${project.slug}`} className="project-link" state={origin} data-project-origin={project.slug}
        onPointerEnter={() => prefetchProjectCover(project.slug)}
        onPointerDown={() => prefetchProjectCover(project.slug)}
        onFocus={() => prefetchProjectCover(project.slug)}
      >
        <div className="project-cover">
          <ProjectVisual project={project} className="aspect-[16/10]" />
          <span className="project-hover-label" aria-hidden="true">
            {project.featured ? 'View Case Study' : 'View Project'}
          </span>
        </div>
        <div className="project-summary">
          <div className="min-w-0">
            <p className="eyebrow">{project.category}</p>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
          </div>
          <span className="project-arrow" aria-hidden="true"><ArrowUpRight size={20} /></span>
          <span className="sr-only">{project.featured ? 'View Case Study' : 'View Project'}</span>
        </div>
      </Link>

      <div className="project-meta">
        {(project.technologies.length > 0) && (
          <ul aria-label="Technologies" className="flex flex-wrap gap-x-3 gap-y-1">
            {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        )}
        {project.github && (
          <a href={project.github} target="_blank" rel="noreferrer" className="text-action">
            <GithubIcon className="size-4" /> GitHub
          </a>
        )}
        {project.liveDemo && (
          <a href={project.liveDemo} target="_blank" rel="noreferrer" className="text-action">
            Live Demo <ArrowUpRight className="size-4" />
          </a>
        )}
      </div>
    </article>
  )
}
