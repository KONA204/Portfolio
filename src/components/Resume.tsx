import { ArrowDown, FileText } from 'lucide-react'
import { site } from '../data/site'
import { SectionHeading } from './SectionHeading'

export function Resume() {
  return (
    <section id="resume" className="content-section">
      <div className="container-x">
        <SectionHeading eyebrow="Résumé" title="Want the full story?" revealTitleOnly />
        <div className="item-surface flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-start gap-3">
            <FileText className="mt-1 size-6 shrink-0 text-bone" aria-hidden="true" />
            <p className="body-copy">Download my résumé to see my experience, education and skills.</p>
          </div>
          <a href={site.resumeUrl} target="_blank" rel="noreferrer" className="action-primary">
            <ArrowDown className="action-icon action-icon-down size-4" aria-hidden="true" />
            Download Résumé
          </a>
        </div>
      </div>
    </section>
  )
}
