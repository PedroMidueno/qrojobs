import { z } from 'zod'

const envSchema = z.object({
  NUXT_PUBLIC_AUTH_BASE_URL: z.url({ error: 'Variable NUXT_PUBLIC_AUTH_BASE_URL must be an url' }),
  NUXT_PUBLIC_API_BASE_URL: z.url({ error: 'Variable NUXT_PUBLIC_API_BASE_URL must be an url' }),
  NUXT_PUBLIC_APP_URL: z.url({ error: 'Variable NUXT_PUBLIC_APP_URL must be an url' })
})

const { success, error } = envSchema.safeParse(process.env)

if (!success) {
  throw error
}
