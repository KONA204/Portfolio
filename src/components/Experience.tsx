import { experiences } from '../data/experience'
import { SectionHeading } from './SectionHeading'

export function Experience() {
  return (
    <section id="experience" className="content-section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Experience"
          title="Industry experience."
          description="Hands-on work from my SIWES industrial placement."
        />

        <div className="section-stack">
          {experiences.map((experience) => (
            <article key={experience.company} className="item-surface item-stack">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="item-title">{experience.company}</h3>
                <span className="meta-text">{experience.period}</span>
              </div>
              <p className="meta-text">
                {experience.title} <span aria-hidden="true">/</span> {experience.team}
              </p>
              <p className="body-copy">{experience.summary}</p>

              <div className="meta-text flex flex-wrap gap-x-4 gap-y-2">
                {['Website', 'Marketing', 'UI/UX', 'Development'].map((tag) => <span key={tag}>{tag}</span>)}
              </div>

              <ul className="item-grid mt-2 list-disc pl-5">
                {experience.responsibilities.map((responsibility) => (
                  <li key={responsibility} className="body-copy">{responsibility}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
