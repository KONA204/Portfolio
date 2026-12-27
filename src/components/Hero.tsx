import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { StatusBadge } from './StatusBadge'

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container-x hero-layout">
        <img
          className="hero-portrait"
          src="/emmanuel-idowu.jpg"
          alt={site.name}
          width={1122}
          height={1402}
          fetchPriority="high"
        />
        <div className="hero-copy">
          <p data-hero-role className="hero-role">{site.role}</p>
          <h1 className="hero-title" data-hero-name>{site.name}</h1>
          <div className="hero-intro">
            <p data-hero-copy>{site.bio}</p>
            <div data-hero-actions className="hero-actions">
              <Link to="/#featured" className="action-primary">
                View My Work
                <ArrowDown className="action-icon action-icon-down" size={17} aria-hidden="true" />
              </Link>
              <Link to="/#contact" className="text-action">
                Get in touch
                <ArrowUpRight className="action-icon" size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="hero-foot">
            <span>{site.location}</span>
            <StatusBadge />
          </div>
        </div>
      </div>
    </section>
  )
}
