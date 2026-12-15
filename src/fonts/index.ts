import { Google_Sans } from 'next/font/google'
import localFont from 'next/font/local'

// OJO: "Test" es la versión de prueba de Ashcroft. Sustituir por la licenciada antes de publicar:
// además le faltan glifos (& ' " ( ) : ; ! ? @ # %), que hoy salen con la fuente de respaldo.
export const fontDisplay = localFont({
  src: './ashcrofttest-light-webfont.woff2',
  weight: '300',
  display: 'swap',
  variable: '--font-display',
  // Respaldo serif para los glifos que faltan (por defecto Next usaría Arial).
  adjustFontFallback: 'Times New Roman',
  fallback: ['Georgia', 'serif'],
})

export const fontSans = Google_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
  // Next no tiene métricas de Google Sans para generar la fuente de reserva ajustada.
  adjustFontFallback: false,
  fallback: ['system-ui', 'sans-serif'],
})
