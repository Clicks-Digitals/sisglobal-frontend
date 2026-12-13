import { useState } from 'react'
import type { ReactNode } from 'react'

type Props = {
  eyebrow: string
  heading: ReactNode
  image: string | undefined
  /** What the picture shows. Left empty, it is treated as decoration. */
  imageAlt?: string
  pillars: { title: string; copy: string }[]
}

export default function DifferenceSection({ eyebrow, heading, image, imageAlt = '', pillars }: Props) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="difference-stage">
      <div className="difference-head">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2>{heading}</h2>
      </div>
      <div className="difference-split">
        <figure className="difference-media" data-curtain>
          {image ? <img src={image} alt={imageAlt} /> : null}
        </figure>
        <div className="difference-faq">
          {pillars.map((pillar, index) => {
            const expanded = open === index
            return (
              <article key={index} className={expanded ? 'is-open' : undefined}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? null : index)}
                >
                  <span className="difference-num">{String(index + 1).padStart(2, '0')}</span>
                  <span className="difference-faq-title">{pillar.title}</span>
                  <span className="difference-faq-plus" aria-hidden="true">
                    <span />
                    <span />
                  </span>
                </button>
                <div className="difference-faq-body">
                  <div>
                    <p>{pillar.copy}</p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </div>
  )
}
