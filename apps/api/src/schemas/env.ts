import z from 'zod'

export const envVariablesSchema = z.object({
  // DB
  DATABASE_URL: z.string({ error: 'DATABASE_URL env variable is not defined' }).nonempty(),

  // BETTER AUTH
  BETTER_AUTH_SECRET: z.string({ error: 'BETTER_AUTH_SECRET env variable is not defined' }).min(32),
  BETTER_AUTH_URL: z.url({ error: 'BETTER_AUTH_URL env variable must be an url' }).nonempty(),

  // Frontend
  FRONTEND_URL: z.url({ error: 'FRONTEND_URL env variable must be an url' }).nonempty(),

  // Google OAuth
  GOOGLE_CLIENT_ID: z.string({ error: 'GOOGLE_CLIENT_ID env variable is not defined' }).nonempty(),
  GOOGLE_CLIENT_SECRET: z.string({ error: 'GOOGLE_CLIENT_SECRET env variable is not defined' }).nonempty()
})

export type EnvVariables = z.infer<typeof envVariablesSchema>
