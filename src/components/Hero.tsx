import { ArrowDown, ArrowRight, MessageSquare } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { site } from '../data/site'
import { StatusBadge } from './StatusBadge'

const codeLines = [
  { indent: 0, text: 'const Emmanuel = {', highlight: false },
  { indent: 1, text: 'role: "Software Engineer",', highlight: false },
  { indent: 1, text: 'focus: [', highlight: false },
  { indent: 2, text: '"Web Development",', highlight: false },
  { indent: 2, text: '"UI/UX",', highlight: false },
  { indent: 2, text: '"Machine Learning"', highlight: false },
  { indent: 1, text: '],', highlight: false },
  { indent: 1, text: 'currentlyBuilding: true', highlight: true },
  { indent: 0, text: '};', highlight: false },
]

export function Hero() {
  const reduced = useReducedMotion()
  const ease = [0.22, 1, 0.36, 1] as const

  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-7"
          >
            <StatusBadge />
          </motion.div>

          <motion.p
            className="mb-4 font-mono text-sm tracking-[0.3em] text-accent uppercase"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease }}
          >
            Software Engineer
          </motion.p>

          <motion.h1
            className="text-4xl font-bold leading-[1.05] tracking-tight text-bone text-balance sm:text-5xl md:text-6xl lg:text-[4.25rem]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease }}
          >
            Building digital experiences with{' '}
            <span className="text-accent">code</span>, <span className="text-accent">design</span> &{' '}
            <span className="text-accent">technology</span>.
          </motion.h1>

          <motion.p
            className="mt-6 max-w-xl text-lg leading-relaxed text-mist"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.26, ease }}
          >
            {site.bio}
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36, ease }}
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('projects')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
              }}
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              View My Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
              }}
              className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-6 py-3.5 text-sm font-semibold text-bone transition-colors hover:border-accent/60 hover:text-accent"
            >
              <MessageSquare className="h-4 w-4" />
              Let's Talk
            </a>
          </motion.div>

          <motion.a
            href={site.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 font-mono text-sm text-mist underline-offset-4 transition-colors hover:text-accent"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Download Résumé
            <ArrowDown className="h-3.5 w-3.5" />
          </motion.a>
        </div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease }}
        >
          <div className="absolute -inset-6 rounded-3xl bg-accent/5 blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl border border-line-strong bg-surface/90 shadow-2xl shadow-black/50 backdrop-blur">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-xs text-mist">emmanuel.js</span>
            </div>
            <div className="px-5 py-5 font-mono text-sm leading-7 sm:text-[15px]">
              {codeLines.map((line, i) => (
                <motion.div
                  key={i}
                  className="flex"
                  initial={reduced ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.09, duration: 0.35 }}
                >
                  <span className="mr-4 w-6 select-none text-right text-mist/40">{i + 1}</span>
                  <span
                    className={
                      line.highlight
                        ? 'rounded bg-accent-soft px-1 text-accent'
                        : 'text-fog'
                    }
                    style={{ paddingLeft: `${line.indent * 1.25}rem` }}
                  >
                    <span className="text-[#7dd3fc]">{"{"}</span>
                    {line.text}
                    <span className="text-[#7dd3fc]">{"}"}</span>
                  </span>
                </motion.div>
              ))}
              <motion.div
                className="mt-2 ml-6 inline-block h-5 w-2 bg-accent"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 1] }}
                transition={{ delay: 1.6, duration: 1.2, repeat: Infinity, repeatType: 'reverse' }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
