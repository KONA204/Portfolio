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

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="space-y-5 text-base leading-relaxed text-mist md:text-lg">
            <p>
              I'm Emmanuel — a Nigerian software engineering graduate with interests spanning{' '}
              <span className="text-fog">software development</span>,{' '}
              <span className="text-fog">web technologies</span>,{' '}
              <span className="text-fog">UI/UX design</span> and{' '}
              <span className="text-fog">machine learning</span>.
            </p>
            <p>
              My technical background includes building websites and applications, working with
              modern frontend technologies, designing interfaces and experimenting with
              machine-learning systems.
            </p>
            <p>
              I gained practical industry experience during my SIWES placement at{' '}
              <span className="text-accent">Spectranet Limited</span>, where I worked on website
              maintenance, updates, notifications and popups, digital content, outreach and
              related technology tasks.
            </p>
            <p>
              My final-year project focused on{' '}
              <span className="text-accent">
                machine learning for forensic handwriting verification
              </span>
              .
            </p>
          </div>

          <div className="min-w-0">
            {principles.map((p) => (
              <div key={p.title} className="border-b border-line py-4 first:pt-0">
                  <h3 className="font-semibold text-bone">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-mist">{p.text}</p>
              </div>
            ))}
          </div>
        </div>

        <dl
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.value} className="bg-ink-2 p-6 md:p-8">
              <dt className="order-2 mt-1 block font-mono text-xs tracking-widest text-mist uppercase">
                {s.label}
              </dt>
              <dd className="text-xl font-semibold text-bone md:text-2xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
