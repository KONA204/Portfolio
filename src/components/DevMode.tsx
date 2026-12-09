import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Code2 } from 'lucide-react'

const SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
]

export function DevMode() {
  const [active, setActive] = useState(false)
  const buffer = useRef<string[]>([])
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      buffer.current.push(key)
      if (buffer.current.length > SEQUENCE.length) buffer.current.shift()

      const match = buffer.current.every((k, i) => k === SEQUENCE[i])
      if (match) {
        buffer.current = []
        setActive(true)
        clearTimeout(timer.current)
        timer.current = setTimeout(() => setActive(false), 4200)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      clearTimeout(timer.current)
    }
  }, [])

  return (
    <>
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed bottom-24 right-6 z-50 flex items-center gap-3 rounded-xl border border-accent/40 bg-ink/95 px-4 py-3 shadow-lg shadow-black/40 backdrop-blur"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            role="status"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft text-accent">
              <Code2 className="h-4 w-4" />
            </span>
            <div>
              <p className="font-mono text-sm font-medium text-accent">DEV MODE UNLOCKED</p>
              <p className="font-mono text-[11px] text-mist">↑ ↑ ↓ ↓ ← → ← → B A · nice one</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {active && (
          <motion.div
            className="pointer-events-none fixed inset-0 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-grid opacity-[0.22]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(163,230,53,0.08),transparent_60%)]" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
