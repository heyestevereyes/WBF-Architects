type ProjectTitleProps = {
  children: string
  as?: 'h1' | 'h2' | 'h3' | 'span'
  /** Tamaño y espaciado; la tipografía y las mayúsculas las pone el componente. */
  className?: string
}

/**
 * Único sitio donde se decide cómo se ve el nombre de un proyecto. Las mayúsculas son solo de
 * CSS: los datos, los metadatos y los lectores de pantalla conservan el texto normal.
 */
export function ProjectTitle({ children, as: Tag = 'span', className }: ProjectTitleProps) {
  return (
    <Tag className={['font-display font-light uppercase', className].filter(Boolean).join(' ')}>
      {children}
    </Tag>
  )
}
