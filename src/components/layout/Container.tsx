import type { ComponentPropsWithoutRef } from 'react'

type ContainerProps = ComponentPropsWithoutRef<'div'> & { as?: 'div' | 'header' | 'section' }

export function Container({ as: Component = 'div', className = '', ...props }: ContainerProps) {
  return <Component className={`mx-auto w-full max-w-site px-gutter ${className}`} {...props} />
}
