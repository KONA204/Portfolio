import { GraduationCap } from 'lucide-react'
import { education } from '../data/experience'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Education() {
  return (
    <section id="education" className="relative scroll-mt-20 py-20 md:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="07 · Education" title="Education." />

        <Reveal>
          <div className="rounded-2xl border border-line bg-surface/60 p-6 md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft text-accent">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-bone md:text-2xl">{education.degree}</h3>
                  {education.institution && (
                    <p className="mt-0.5 text-sm text-mist">
                      {education.institution}
                      {education.graduationYear ? ` · ${education.graduationYear}` : ''}
                    </p>
                  )}
                </div>
              </div>
              <span className="rounded-full border border-line bg-ink/60 px-4 py-1.5 font-mono text-xs text-mist">
                Bachelor's Degree
              </span>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              <div>
                <p className="mb-3 font-mono text-xs tracking-widest text-accent uppercase">
                  Relevant Coursework
                </p>
                <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                  {education.coursework.map((c) => (
                    <li key={c} className="flex items-center gap-2.5 text-sm text-mist">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-3 font-mono text-xs tracking-widest text-accent uppercase">
                  Final-Year Project
                </p>
                <p className="rounded-xl border border-line bg-ink-2/60 p-4 text-sm leading-relaxed text-fog">
                  {education.finalYearProject}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
