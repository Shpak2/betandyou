// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: [
    'normalize.css',
    '~/assets/scss/main.scss'
  ],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @use "~/assets/scss/variables/index" as *;
            @use "~/assets/scss/mixins/mixins" as *;
          `
        }
      }
    }
  },
  fonts: {
    families: [
      {
        name: 'Montserrat',
        provider: 'google',
        weights: [700, 800, 900],
        styles: ['normal'],
        global: true,
      }
    ],
    provider: 'google'
  },
  modules: ['@nuxt/fonts']
})