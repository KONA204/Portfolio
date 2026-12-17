import { skillCategories } from '../data/skills'
import { SectionHeading } from './SectionHeading'

export function Skills() {
  return (
    <section id="skills" className="content-section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Skills"
          title="The technologies I work with."
          description="A practical snapshot of the tools and technologies I've used to build, design and experiment."
        />

        <div className="item-grid item-grid-even">
          {skillCategories.map((category) => (
            <article key={category.name} className="item-surface item-stack">
              <h3 className="item-title">{category.name}</h3>
              <ul className="item-list">
                {category.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
