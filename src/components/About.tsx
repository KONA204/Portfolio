import { SectionHeading } from './SectionHeading'

const principles = [
  {
    title: 'Build',
    text: 'Turn ideas into functional digital products.',
  },
  {
    title: 'Learn',
    text: 'Continuously explore new technologies and improve existing skills.',
  },
  {
    title: 'Design',
    text: 'Create experiences that are useful, intuitive and visually polished.',
  },
]

const stats = [
  { value: 'Software Engineering', label: 'Graduate' },
  { value: 'Web Development', label: '& UI/UX' },
  { value: 'Machine Learning', label: 'Research' },
  { value: 'Industry', label: 'Experience' },
]

export function About() {
  return (
    <section id="about" className="content-section">
      <div className="container-x">
        <SectionHeading eyebrow="About" title="About Me." />

        <div className="section-split">
          <div className="body-copy space-y-4">
            <p>
              I'm Emmanuel — a Nigerian software engineering graduate with interests spanning{' '}
              <span className="text-fog">software development</span>,{' '}
              <span className="text-fog">web technologies</span>,{' '}
              <span className="text-fog">UI/UX design</span> and{' '}
              <span className="text-fog">machine learning</span>.
            </p>
            <p>
              My technical background includes building websites and applications, working with
              modern frontend technologies, designing interfaces and experimenting with{' '}
              <span className="whitespace-nowrap">machine-learning systems.</span>
            </p>
            <p>
              I gained practical industry experience during my SIWES placement at{' '}
              <span className="text-fog">Spectranet Limited</span>, where I worked on website
              maintenance, updates, notifications and popups, digital content, outreach and
              related technology tasks.
            </p>
            <p>
              My final-year project focused on{' '}
              <span className="text-fog">
                machine learning for forensic handwriting verification
              </span>
              .
            </p>
          </div>

          <div className="item-stack">
            {principles.map((p) => (
              <div key={p.title} className="item-surface item-stack">
                  <h3 className="item-title">{p.title}</h3>
                  <p className="body-copy">{p.text}</p>
              </div>
            ))}
          </div>
        </div>

        <dl className="item-grid item-grid-even mt-8">
          {stats.map((fact) => (
            <div key={fact.value} className="item-surface flex flex-col gap-2">
              <dt className="meta-text order-2">{fact.label}</dt>
              <dd className="item-title">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
