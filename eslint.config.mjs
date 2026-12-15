import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import prettier from 'eslint-config-prettier/flat'

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    // La UI nunca toca la fuente de datos: todo pasa por @/lib/data.
    files: ['src/components/**/*.{ts,tsx}', 'src/app/(site)/**/*.{ts,tsx}', 'src/lib/metadata.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            { name: '@sanity/client', message: 'Usa las funciones de @/lib/data.' },
            { name: 'next-sanity', message: 'Usa las funciones de @/lib/data.' },
          ],
          patterns: [
            { group: ['@content/*', '**/content/*'], message: 'Usa las funciones de @/lib/data.' },
            { group: ['@/lib/sanity/*'], message: 'Usa las funciones de @/lib/data.' },
          ],
        },
      ],
    },
  },
  globalIgnores([
    '.next/**',
    '.sanity/**',
    'projects/**',
    'next-env.d.ts',
    'src/lib/sanity/sanity.types.ts',
    'content/images.generated.json',
  ]),
])
