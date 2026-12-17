import { projects } from '../data/projects'
import { ProjectCard } from './ProjectCard'
import { SectionHeading } from './SectionHeading'

export function Projects() {
  return (
    <section id="projects" className="content-section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work."
          description="A selection of projects across web development, design and interactive concepts."
        />

        <div className="grid gap-x-8 gap-y-10 md:grid-cols-2">
          {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </div>
    </section>
  )
}
