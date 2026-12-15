import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Evita que `next dev` escriba su propio bloque en AGENTS.md; la guía del proyecto es CLAUDE.md.
  agentRules: false,
  images: {
    // Imágenes locales: las optimiza Next. Al conectar Sanity, volver al loader de su CDN:
    // loader: 'custom', loaderFile: './src/lib/sanity/image-loader.ts'
    formats: ['image/avif', 'image/webp'],
  },
}

export default nextConfig
