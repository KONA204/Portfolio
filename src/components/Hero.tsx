import { ArrowDown, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { StatusBadge } from './StatusBadge'

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container-x">
        <div data-hero-reveal className="hero-status">
          <StatusBadge />
        </div>
        <h1 className="hero-title">
          <span data-hero-name>{site.name}</span>{' '}
          <span data-hero-reveal className="hero-role">{site.role}</span>
        </h1>
        <div data-hero-reveal className="hero-intro">
          <p>{site.bio}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <Link to="/#featured" className="action-primary">
              View My Work
              <ArrowDown size={17} aria-hidden="true" />
            </Link>
            <Link to="/#contact" className="text-action">
              Let's Talk
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <a href={site.resumeUrl} target="_blank" rel="noreferrer" className="text-action">
              Download Résumé
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
