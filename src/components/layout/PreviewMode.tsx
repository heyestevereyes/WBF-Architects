'use client'

import { useIsPresentationTool } from 'next-sanity/hooks'
import { VisualEditing } from 'next-sanity/visual-editing'
import { useRouter } from 'next/navigation'

/** Solo se monta en Draft Mode: overlays de edición y refresco al cambiar contenido. */
export function PreviewMode() {
  const router = useRouter()
  const isPresentationTool = useIsPresentationTool()

  return (
    <>
      <VisualEditing
        refresh={() => {
          router.refresh()
          return new Promise((resolve) => setTimeout(resolve, 1000))
        }}
      />
      {isPresentationTool === false && (
        // Ruta de API: <Link> la precargaría y desactivaría el preview sin querer.
        // eslint-disable-next-line @next/next/no-html-link-for-pages
        <a
          href="/api/draft-mode/disable"
          className="fixed right-4 bottom-4 z-50 rounded-full bg-accent px-4 py-3 text-sm font-medium text-background"
        >
          Exit preview
        </a>
      )}
    </>
  )
}
