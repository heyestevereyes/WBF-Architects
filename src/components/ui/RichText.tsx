import { PortableText, type PortableTextComponents } from '@portabletext/react'

import type { RichText as RichTextValue } from '@/lib/data/types'

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => <h2 className="mt-stack text-xl">{children}</h2>,
    h3: ({ children }) => <h3 className="mt-stack text-lg">{children}</h3>,
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc pl-5">{children}</ul>,
  },
  marks: {
    link: ({ children, value }) => (
      <a href={value?.href} className="text-accent underline underline-offset-4">
        {children}
      </a>
    ),
  },
}

export function RichText({ value }: { value: RichTextValue }) {
  return (
    <div className="max-w-prose space-y-4">
      <PortableText value={value} components={components} />
    </div>
  )
}
