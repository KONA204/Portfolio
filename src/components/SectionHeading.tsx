type SectionHeadingProps = {
  eyebrow: string
  title: string
  description?: string
  id?: string
  revealTitleOnly?: boolean
}

export function SectionHeading({ eyebrow, title, description, id, revealTitleOnly = false }: SectionHeadingProps) {
  return (
    <div data-section-heading={revealTitleOnly ? undefined : true} className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="section-title">{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}
