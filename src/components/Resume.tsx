import { ArrowDown, FileText } from 'lucide-react'
import { site } from '../data/site'

export function Resume() {
  return (
    <section id="resume" className="content-section">
      <div className="container-x">
        <div className="rounded-3xl border border-line bg-surface/60 p-8 md:p-14">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft text-accent">
                <FileText className="h-6 w-6" />
              </div>
              <h2 className="section-title">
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
              className="action-primary"
            >
              <ArrowDown className="size-4" />
              Download Résumé
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
