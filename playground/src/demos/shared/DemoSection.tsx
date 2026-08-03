import type { ReactNode } from "react"

type DemoSectionProps = {
  id: string
  title: string
  description: string
  tags?: string[]
  children: ReactNode
}

export function DemoSection({ id, title, description, tags, children }: DemoSectionProps) {
  return (
    <section className="playground-section" id={id}>
      <div className="playground-section__head">
        <h2>{title}</h2>
        {tags?.length ? (
          <div className="playground-tags">
            {tags.map((tag) => (
              <span key={tag} className="playground-tag">
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>
      <p className="playground-section__desc">{description}</p>
      {children}
    </section>
  )
}
