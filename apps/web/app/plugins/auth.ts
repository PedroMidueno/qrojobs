import { createAuthClient } from 'better-auth/vue'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()

  // Durante SSR necesitamos reenviar la cookie recibida por Nuxt hacia NestJS.
  const headers = import.meta.server ? useRequestHeaders(['cookie']) : undefined

  const auth = createAuthClient({
    baseURL: config.public.authBaseUrl,
    fetchOptions: {
      credentials: 'include',
      headers
    }
  })

  return {
    provide: {
      auth
    }
  }
})
