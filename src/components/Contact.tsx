import { useState } from 'react'
import { CheckCircle2, Send, XCircle } from 'lucide-react'
import { site } from '../data/site'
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
      'w-full rounded-xl border bg-ink-2 px-4 py-3 text-base text-bone placeholder:text-mist focus:border-accent/70',
      errors[key] ? 'border-accent' : 'border-line',
    )

  return (
    <section id="contact" className="content-section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something."
          description="Have an idea, opportunity or project you'd like to discuss? Send me a message."
        />

        <div className="section-split items-start">
          <div className="item-stack">
            <div>
              <a
                href={`mailto:${site.email}`}
                className="contact-link item-surface block"
              >
                <h3 className="item-title">Email</h3>
                <p className="body-copy mt-2 wrap-anywhere">{site.email}</p>
              </a>
            </div>
            {Object.values(site.socials)
              .filter((s) => s.url)
              .map((s) => (
                <div key={s.label}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-link item-surface group flex items-center justify-between gap-3"
                  >
                    <div>
                      <h3 className="item-title">{s.label}</h3>
                      <p className="body-copy mt-2 wrap-anywhere">@{s.handle}</p>
                    </div>
                    <Send className="h-5 w-5 shrink-0 text-mist group-hover:text-accent" />
                  </a>
                </div>
              ))}
          </div>

          <form onSubmit={onSubmit} noValidate className="item-surface">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="meta-text mb-2 block font-semibold text-mist">
                  Name
                </label>
                <input id="name" value={form.name} onChange={set('name')} placeholder="Your name" className={field('name')} />
                {errors.name && <p className="meta-text mt-2 text-accent">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="meta-text mb-2 block font-semibold text-mist">
                  Email
                </label>
                <input id="email" type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" className={field('email')} />
                {errors.email && <p className="meta-text mt-2 text-accent">{errors.email}</p>}
              </div>
            </div>
            <div className="mt-4">
              <label htmlFor="subject" className="meta-text mb-2 block font-semibold text-mist">
                Subject
              </label>
              <input id="subject" value={form.subject} onChange={set('subject')} placeholder="What is this about?" className={field('subject')} />
            </div>
            <div className="mt-4">
              <label htmlFor="message" className="meta-text mb-2 block font-semibold text-mist">
                Message
              </label>
              <textarea id="message" value={form.message} onChange={set('message')} placeholder="Tell me about your idea or opportunity…" rows={5} className={cx(field('message'), 'resize-none')} />
              {errors.message && <p className="meta-text mt-2 text-accent">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="action-primary mt-6 w-full justify-center disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {status === 'sending' ? (
                <>
                  Sending…
                </>
              ) : (
                <>
                  <Send className="action-icon size-4" aria-hidden="true" />
                  Send Message
                </>
              )}
            </button>

            {status === 'success' && (
              <p className="mt-4 flex items-center gap-2 rounded-xl border border-accent/40 bg-accent-soft px-4 py-3 meta-text text-accent" role="status">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                Thanks — your message has been sent.
              </p>
            )}
            {status === 'error' && (
              <p className="mt-4 flex items-center gap-2 rounded-xl border border-accent/40 bg-accent-soft px-4 py-3 meta-text text-accent" role="alert">
                <XCircle className="h-4 w-4 shrink-0" />
                {site.contactEndpoint
                  ? "Something went wrong. Please try again."
                  : 'The contact form is not configured yet. Email me directly instead.'}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
