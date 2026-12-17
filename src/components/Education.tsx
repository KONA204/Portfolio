import { GraduationCap } from 'lucide-react'
import { education } from '../data/experience'
import { SectionHeading } from './SectionHeading'

export function Education() {
  return (
    <section id="education" className="content-section">
      <div className="container-x">
        <SectionHeading eyebrow="Education" title="Education." />

        <div className="item-surface section-stack">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex min-w-0 items-start gap-3">
              <GraduationCap className="mt-1 size-6 shrink-0 text-bone" aria-hidden="true" />
              <div className="min-w-0">
                <h3 className="item-title">{education.degree}</h3>
                {education.institution && (
                  <p className="meta-text mt-2">
                    {education.institution}
                    {education.graduationYear ? ` · ${education.graduationYear}` : ''}
                  </p>
                )}
              </div>
            </div>
            <span className="meta-text">Bachelor's Degree</span>
          </div>

          <div className="item-stack">
            <h4 className="item-title">Relevant Coursework</h4>
            <ul className="item-grid list-disc pl-5">
              {education.coursework.map((course) => <li key={course} className="body-copy">{course}</li>)}
            </ul>
          </div>
          <div className="item-stack">
            <h4 className="item-title">Final-Year Project</h4>
            <p className="body-copy">{education.finalYearProject}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
