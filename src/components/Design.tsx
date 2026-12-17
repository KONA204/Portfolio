import { Layers, MonitorSmartphone, PenTool } from 'lucide-react'
import { FigmaIcon } from './BrandIcons'
import { SectionHeading } from './SectionHeading'

const designAreas = [
  {
    icon: FigmaIcon,
    title: 'UI/UX Design',
    text: 'Designing interfaces in Figma with clean layouts, clear hierarchy and thoughtful interaction.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Responsive Web',
    text: 'Designing and building for every viewport — desktop, tablet and mobile.',
  },
  {
    icon: Layers,
    title: 'Prototyping',
    text: 'Turning concepts into interactive prototypes and demo websites.',
  },
  {
    icon: PenTool,
    title: 'Visual Design',
    text: 'Creating mockups and visual assets from concept to pixel-perfect output.',
  },
]

export function Design() {
  return (
    <section id="design" className="content-section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Design"
          title="Where code meets design."
          description="Design work that pairs visual craft with technical implementation."
        />

        <div className="item-grid item-grid-even">
          {designAreas.map((area) => (
            <article key={area.title} className="item-surface item-stack">
              <area.icon className="size-6 text-bone" aria-hidden="true" />
              <h3 className="item-title">{area.title}</h3>
              <p className="body-copy">{area.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
