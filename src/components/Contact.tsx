import { useState } from 'react'
import { CheckCircle2, Loader2, Send, XCircle } from 'lucide-react'
import { site } from '../data/site'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { cx } from '../utils/cx'

type Status = 'idle' | 'sending' | 'success' | 'error'

const initial = { name: '', email: '', subject: '', message: '' }

export function Contact() {
  const [form, setForm] = useState(initial)
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const set = (key: keyof typeof initial) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    setErrors((er) => ({ ...er, [key]: '' }))
    setStatus('idle')
  }

  const validate = () => {
    const next: Record<string, string> = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.email.trim()) next.email = 'Please enter your email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email.'
    if (!form.message.trim()) next.message = 'Please write a message.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (status === 'sending') return
    if (!validate()) return

    if (!site.contactEndpoint) {
      setStatus('error')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(site.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, subject: form.subject, message: form.message }),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('success')
      setForm(initial)
    } catch {
      setStatus('error')
    }
  }

  const field = (key: keyof typeof initial) =>
    cx(
      'w-full rounded-xl border bg-ink-2 px-4 py-3 text-sm text-bone outline-none transition-colors placeholder:text-mist/50 focus:border-accent/70',
      errors[key] ? 'border-red-500/60' : 'border-line',
    )

  return (
    <section id="contact" className="relative scroll-mt-20 py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="08 · Contact"
          title="Let's build something."
          description="Have an idea, opportunity or project you'd like to discuss? Send me a message."
        />

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="space-y-5">
              <a
                href={`mailto:${site.email}`}
                className="block rounded-2xl border border-line bg-surface/60 p-6 transition-colors hover:border-accent/40"
              >
                <p className="font-mono text-xs tracking-widest text-mist uppercase">Email</p>
                <p className="mt-2 font-mono text-base text-bone">{site.email}</p>
              </a>
              {Object.values(site.socials)
                .filter((s) => s.url)
                .map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-line bg-surface/60 p-6 transition-colors hover:border-accent/40"
                  >
                    <div>
                      <p className="font-mono text-xs tracking-widest text-mist uppercase">{s.label}</p>
                      <p className="mt-2 font-mono text-base text-bone">@{s.handle}</p>
                    </div>
                    <Send className="h-5 w-5 text-mist transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
                  </a>
                ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-line bg-surface/60 p-6 md:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block font-mono text-xs text-mist">
                    Name
                  </label>
                  <input id="name" value={form.name} onChange={set('name')} placeholder="Your name" className={field('name')} />
                  {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block font-mono text-xs text-mist">
                    Email
                  </label>
                  <input id="email" type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" className={field('email')} />
                  {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                </div>
              </div>
              <div className="mt-4">
                <label htmlFor="subject" className="mb-1.5 block font-mono text-xs text-mist">
                  Subject
                </label>
                <input id="subject" value={form.subject} onChange={set('subject')} placeholder="What is this about?" className={field('subject')} />
              </div>
              <div className="mt-4">
                <label htmlFor="message" className="mb-1.5 block font-mono text-xs text-mist">
                  Message
                </label>
                <textarea id="message" value={form.message} onChange={set('message')} placeholder="Tell me about your idea or opportunity…" rows={5} className={cx(field('message'), 'resize-none')} />
                {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-accent-2 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>

              {status === 'success' && (
                <p className="mt-4 flex items-center gap-2 rounded-xl border border-accent/40 bg-accent-soft px-4 py-3 text-sm text-accent" role="status">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  Thanks — your message has been sent.
                </p>
              )}
              {status === 'error' && (
                <p className="mt-4 flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300" role="alert">
                  <XCircle className="h-4 w-4 shrink-0" />
                  {site.contactEndpoint
                    ? "Something went wrong. Please try again."
                    : 'The contact form is not configured yet. Email me directly instead.'}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
