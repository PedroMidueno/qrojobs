import './env.ts'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint'],
  devtools: { enabled: true },
  runtimeConfig: {
    public: {
      authBaseUrl: '',
      apiBaseUrl: '',
      appUrl: ''
    }
  },
  devServer: {
    port: 9000
  },
  compatibilityDate: '2025-07-15',
  eslint: {
    config: {
      stylistic: true
    }
  }
})
