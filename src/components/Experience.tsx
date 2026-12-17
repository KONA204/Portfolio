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

        <div className="relative">
          <div className="absolute top-2 bottom-2 left-[7px] w-px md:left-[9px]">
            <span className="block h-full w-full bg-gradient-to-b from-accent/60 via-line to-transparent" />
          </div>

          {experiences.map((exp) => (
            <div key={exp.company} className="relative mb-8 pl-10 md:pl-14">
              <span className="absolute top-1.5 left-0 flex h-4 w-4 items-center justify-center md:h-5 md:w-5">
                <span className="h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-accent/20 md:h-3 md:w-3" />
              </span>
              <div className="rounded-2xl border border-line bg-surface/60 p-6 md:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-semibold text-bone md:text-2xl">{exp.company}</h3>
                  <span className="font-mono text-xs text-mist md:text-sm">{exp.period}</span>
                </div>
                <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm text-mist">
                  <span className="text-accent">{exp.title}</span>
                  <span className="text-mist/50">/</span>
                  {exp.team}
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mist md:text-base">
                  {exp.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {['Website', 'Marketing', 'UI/UX', 'Development'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-line bg-ink/60 px-2.5 py-1 font-mono text-xs text-fog"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <ul className="mt-6 grid gap-x-8 gap-y-2.5 md:grid-cols-2">
                  {exp.responsibilities.map((r) => (
                    <li key={r} className="flex items-start gap-2.5 text-sm leading-relaxed text-mist">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                      {r}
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
