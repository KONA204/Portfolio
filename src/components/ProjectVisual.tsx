import { cx } from '../utils/cx'
import type { ProjectImage } from '../data/projects'

type ProjectVisualProps = {
  image: ProjectImage
  className?: string
  title: string
}

export function ProjectVisual({ image, className, title }: ProjectVisualProps) {
  const gradient = `linear-gradient(135deg, ${image.from} 0%, ${image.via} 55%, ${image.to} 100%)`
  return (
    <div
      role="img"
      aria-label={`${title} preview`}
      className={cx('relative overflow-hidden', className)}
      style={{ background: gradient }}
    >
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 70% 20%, rgb(255 255 255 / 0.08) 0%, transparent 45%)',
        }}
      />
      <div className="absolute inset-x-0 top-0 flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 h-2 flex-1 max-w-40 rounded-full bg-white/10" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="select-none font-mono text-5xl font-semibold text-white/25 md:text-6xl">
          {image.glyph}
        </span>
      </div>
    </div>
  )
}
