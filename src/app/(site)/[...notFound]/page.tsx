import { notFound } from 'next/navigation'

// Hay dos root layouts (sitio y Studio): esto hace que las URLs desconocidas usen el 404 del sitio.
export default function CatchAll() {
  notFound()
}
