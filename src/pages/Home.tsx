import { Suspense, lazy, useEffect } from 'react'
import { Hero } from '../components/Hero'

const About = lazy(() => import('../components/About').then((m) => ({ default: m.About })))
const Skills = lazy(() => import('../components/Skills').then((m) => ({ default: m.Skills })))
const FeaturedProject = lazy(() =>
  import('../components/FeaturedProject').then((m) => ({ default: m.FeaturedProject })),
)
const Projects = lazy(() => import('../components/Projects').then((m) => ({ default: m.Projects })))
const Experience = lazy(() =>
  import('../components/Experience').then((m) => ({ default: m.Experience })),
)
const Design = lazy(() => import('../components/Design').then((m) => ({ default: m.Design })))
const Education = lazy(() =>
  import('../components/Education').then((m) => ({ default: m.Education })),
)
const GitHubSection = lazy(() =>
  import('../components/GitHubSection').then((m) => ({ default: m.GitHubSection })),
)
const Resume = lazy(() => import('../components/Resume').then((m) => ({ default: m.Resume })))
const Contact = lazy(() => import('../components/Contact').then((m) => ({ default: m.Contact })))

const lazySection = (node: React.ReactNode) => <Suspense fallback={null}>{node}</Suspense>

export default function Home() {
  useEffect(() => {
    document.title = 'Emmanuel Idowu — Software Engineer'

    const description = document.querySelector('meta[name="description"]')
    description?.setAttribute(
      'content',
      'Emmanuel Idowu is a software engineer focused on web development, UI/UX design and machine learning, building modern digital experiences and intelligent technology solutions.',
    )

    const ogTitle = document.querySelector('meta[property="og:title"]')
    ogTitle?.setAttribute('content', 'Emmanuel Idowu — Software Engineer')

    const ogDescription = document.querySelector('meta[property="og:description"]')
    ogDescription?.setAttribute(
      'content',
      'Software engineer building modern web experiences while exploring UI/UX and machine learning.',
    )

    const canonical = document.querySelector('link[rel="canonical"]')
    canonical?.setAttribute('href', 'https://emmanuelidowu.dev/')
  }, [])

  return (
    <main>
      <Hero />
      {lazySection(<About />)}
      {lazySection(<Skills />)}
      {lazySection(<FeaturedProject />)}
      {lazySection(<Projects />)}
      {lazySection(<Experience />)}
      {lazySection(<Design />)}
      {lazySection(<Education />)}
      {lazySection(<GitHubSection />)}
      {lazySection(<Resume />)}
      {lazySection(<Contact />)}
    </main>
  )
}
