import { loadEnvConfig } from '@next/env'
import { defineCliConfig } from 'sanity/cli'

// El CLI no lee .env.local por sí solo para variables NEXT_PUBLIC_*.
loadEnvConfig(process.cwd())

export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'missing-project-id',
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  },
  typegen: {
    path: './src/**/*.{ts,tsx}',
    schema: 'sanity/schema.json',
    generates: './src/lib/sanity/sanity.types.ts',
    overloadClientMethods: true,
  },
})
