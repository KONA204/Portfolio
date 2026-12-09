import { ArrowDown, FileText } from 'lucide-react'
import { site } from '../data/site'
import { Reveal } from './Reveal'

export function Resume() {
  return (
    <section id="resume" className="relative scroll-mt-20 py-8 md:py-12">
      <div className="container-x">
        <Reveal>
          <div className="rounded-3xl border border-line bg-surface/60 p-8 md:p-14">
            <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft text-accent">
                  <FileText className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-semibold tracking-tight text-bone text-balance md:text-3xl">
                  Want the full story?
                </h2>
                <p className="mt-2 max-w-md text-base leading-relaxed text-mist">
                  Download my résumé to see my experience, education and skills.
                </p>
              </div>
              <a
                href={site.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
              >
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                Download Résumé
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
