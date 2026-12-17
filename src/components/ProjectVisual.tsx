import { cx } from '../utils/cx'
import type { Project } from '../data/projects'

type ProjectVisualProps = {
  project: Project
  className?: string
  eager?: boolean
}

export function ProjectVisual({ project, className, eager = false }: ProjectVisualProps) {
  const featured = project.featured
  return (
    <div className={cx('project-visual', className)}>
      <img
        src={`/project-covers/${project.slug}.webp`}
        alt=""
        width={featured ? 1200 : 508}
        height={featured ? 800 : 508}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </div>
  )
}
