import type { ElementType } from 'react'

// Los datos en src/data/cv.ts a veces incluyen HTML simple (<b>) para destacar
// tecnologías o logros clave. Es contenido propio, nunca input de usuario, así
// que renderizarlo como HTML es seguro.
interface HtmlProps {
  as?: ElementType
  html: string
  className?: string
}

export function Html({ as: Tag = 'span', html, className }: HtmlProps) {
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />
}
