import { useEffect, useRef } from 'react'
import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Skills } from '../components/Skills'
import { FeaturedProject } from '../components/FeaturedProject'
import { Projects } from '../components/Projects'
import { Experience } from '../components/Experience'
import { Design } from '../components/Design'
import { Education } from '../components/Education'
import { GitHubSection } from '../components/GitHubSection'
import { Resume } from '../components/Resume'
import { Contact } from '../components/Contact'
import { usePortfolioMotion } from '../hooks/usePortfolioMotion'

export default function Home() {
  const main = useRef<HTMLElement>(null)
  usePortfolioMotion(main)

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
    <main ref={main} className="home-page">
      <Hero />
      <FeaturedProject />
      <Projects />
      <About />
      <Skills />
      <Experience />
      <Design />
      <Education />
      <GitHubSection />
      <Resume />
      <Contact />
    </main>
  )
}
