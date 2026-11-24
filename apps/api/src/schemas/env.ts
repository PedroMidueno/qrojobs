import z from 'zod'

export const envVariablesSchema = z.object({
  DATABASE_URL: z.string({ error: 'DATABASE_URL env variable is not defined' }).nonempty()
})

export type EnvVariables = z.infer<typeof envVariablesSchema>
