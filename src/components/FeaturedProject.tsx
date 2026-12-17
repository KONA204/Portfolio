import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GithubIcon } from './BrandIcons'
import { featuredProject as project } from '../data/projects'
import { useProjectOrigin } from '../hooks/useProjectTransition'
import { prefetchProjectCover } from './projectCoverSources'
import { ProjectVisual } from './ProjectVisual'
import { SectionHeading } from './SectionHeading'

export function FeaturedProject() {
  const origin = useProjectOrigin()

  return (
    <section id="featured" className="content-section featured-section" aria-labelledby="featured-title">
      <div className="container-x">
        <SectionHeading id="featured-title" eyebrow="Featured research" title="Forensic Handwriting Verification" />
        <Link to={`/projects/${project.slug}`} className="featured-link item-surface" state={origin} data-project-origin={project.slug}
        onPointerEnter={() => prefetchProjectCover(project.slug)}
        onPointerDown={() => prefetchProjectCover(project.slug)}
        onFocus={() => prefetchProjectCover(project.slug)}
      >
          <ProjectVisual project={project} className="featured-visual" eager />
          <div className="featured-summary">
            <p className="project-description">{project.description}</p>
            <span className="featured-action">
              Read the case study <ArrowUpRight className="action-icon" size={17} aria-hidden="true" />
            </span>
          </div>
        </Link>
        {(project.github || project.liveDemo) && (
          <div className="flex flex-wrap gap-4 pt-4">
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
        )}
      </div>
    </section>
  )
}
