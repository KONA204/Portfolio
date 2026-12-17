import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <main className="flex min-h-dvh items-center justify-center">
      <div className="container-x py-24">
        <p className="eyebrow mb-2">404</p>
        <h1 className="section-title">
          Lost in the code?
        </h1>
        <p className="body-copy mt-8">
          The page you're looking for doesn't exist.
        </p>
        <Link
          to="/"
          className="action-primary mt-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back home
        </Link>
      </div>
    </main>
  )
}
