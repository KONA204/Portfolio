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

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {designAreas.map((a) => (
            <div key={a.title}>
              <div className="group h-full rounded-2xl border border-line bg-surface/60 p-6">
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-ink-2 text-fog">
                  <a.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-bone">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{a.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
