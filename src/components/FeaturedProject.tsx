import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GithubIcon } from './BrandIcons'
import { featuredProject as project } from '../data/projects'
import { ProjectVisual } from './ProjectVisual'
import { SectionHeading } from './SectionHeading'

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
    <section id="featured" className="content-section featured-section">
      <div className="container-x">
        <SectionHeading eyebrow="Featured" title="The final-year project." />

        <article className="featured-card">
          <Link to={`/projects/${project.slug}`} className="featured-link">
            <ProjectVisual project={project} className="featured-visual" eager />
            <div className="featured-summary">
              <p className="eyebrow">{project.category}</p>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <span className="featured-action">
                Read the Case Study <ArrowRight size={17} aria-hidden="true" />
              </span>
            </div>
          </Link>

          <div className="featured-notes">
            <div>
              <p className="leading-relaxed text-mist">{project.longDescription}</p>
              <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-sm text-mist">
                {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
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
            <div>
              <p className="eyebrow mb-3">Verification Pipeline</p>
              <ol className="grid list-decimal gap-x-6 gap-y-1 pl-5 text-sm text-mist sm:grid-cols-2">
                {pipeline.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
