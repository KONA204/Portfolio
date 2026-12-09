import { skillCategories } from '../data/skills'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-20 py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="02 · Skills"
          title="The technologies I work with."
          description="A practical snapshot of the tools and technologies I've used to build, design and experiment."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => (
            <Reveal key={cat.name} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-line bg-surface/60 p-6 transition-colors hover:border-accent/40">
                <p className="mb-4 font-mono text-xs tracking-widest text-accent uppercase">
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
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
