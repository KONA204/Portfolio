import { projects } from '../data/projects'
import { ProjectCard } from './ProjectCard'
import { SectionHeading } from './SectionHeading'

export function Projects() {
  return (
    <section id="projects" className="content-section">
      <div className="container-x">
        <SectionHeading eyebrow="Projects" title="Selected work" />

        <div className="item-grid item-grid-even">
          {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </div>
    </section>
  )
}
