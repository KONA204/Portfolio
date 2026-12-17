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

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat) => (
            <div key={cat.name}>
              <div className="h-full rounded-2xl border border-line bg-surface/60 p-6">
                <p className="mb-4 font-mono text-xs tracking-widest text-mist uppercase">
                  {cat.name}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {cat.skills.map((s) => (
                    <li
                      key={s}
                      className="rounded-lg border border-line bg-ink/60 px-3 py-1.5 font-mono text-sm text-fog"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
