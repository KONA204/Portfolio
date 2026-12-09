import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="py-32 text-center">
        <p className="font-mono text-sm tracking-[0.3em] text-accent uppercase">404</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-bone text-balance sm:text-5xl">
          Lost in the code?
        </h1>
        <p className="mt-4 text-base text-mist">
          The page you're looking for doesn't exist.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-accent-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back home
        </Link>
      </div>
    </main>
  )
}
