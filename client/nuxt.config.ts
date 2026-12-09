// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  devServer: {
    host: '0.0.0.0',
    port: 3000
  },
  css: [
    '~/assets/scss/main.scss'
  ],
  runtimeConfig: {
    public: {
      apiHost: process.env.NUXT_PUBLIC_API_HOST,
      apiPort: process.env.NUXT_PUBLIC_API_PORT
    }
  }
})
