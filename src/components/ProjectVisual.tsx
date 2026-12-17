import { useLayoutEffect, useRef, type CSSProperties } from 'react'
import { cx } from '../utils/cx'
import type { Project } from '../data/projects'
import { projectCover } from './projectCoverSources'

type ProjectVisualProps = {
  project: Project
  className?: string
  eager?: boolean
  expanded?: boolean
}

export function ProjectVisual({ project, className, eager = false, expanded = false }: ProjectVisualProps) {
  const { src, srcSet, largest, ratio } = projectCover(project.slug)
  const frameRef = useRef<HTMLSpanElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)

  useLayoutEffect(() => {
    const frame = frameRef.current
    const image = imageRef.current
    if (!frame || !image) return

    const size = () => {
      const width = frame.clientWidth
      if (width > 0) image.sizes = `${width}px`
    }
    size()
    const observer = new ResizeObserver(size)
    observer.observe(frame)
    return () => observer.disconnect()
  }, [project.slug])

  return (
    <div
      className={cx('project-visual', expanded && 'project-visual-expanded', className)}
      data-project-cover={project.slug}
      data-cover-role={expanded ? 'expanded' : 'card'}
      style={{ '--cover-ratio': ratio, '--cover-max': `${largest.width}px` } as CSSProperties}
    >
      <span className="project-image-frame" ref={frameRef}>
        <img
          ref={imageRef}
          src={src}
          srcSet={srcSet}
          sizes={expanded ? '(max-width: 600px) 90vw, 1132px' : '(min-width: 768px) 46vw, 90vw'}
          alt=""
          width={largest.width}
          height={Math.round(largest.width / ratio)}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
      </span>
    </div>
  )
}
