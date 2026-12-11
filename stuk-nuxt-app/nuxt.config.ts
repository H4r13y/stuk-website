export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',

  devtools: { enabled: true },

  /*
   * Runtime Config
   * - public: im Browser verfügbar
   * - default: lokal localhost, prod per ENV
   */
  runtimeConfig: {
    // Private (nur server-side)
    emailStrapiToken: process.env.EMAIL_STRAPI_TOKEN || '',
    strapiServer: process.env.NUXT_STRAPI_URL_SERVER || 'http://strapi-app:1337',

    // Public (client + server)
    public: {
      
      strapiBase: process.env.NUXT_PUBLIC_STRAPI_URL || 'https://dev.stuk-leipzig.de',
      strapiPrefix: process.env.NUXT_PUBLIC_STRAPI_PREFIX || '/api',

      strapiUrl: process.env.NUXT_PUBLIC_STRAPI_URL || 'http://localhost:1337',
      emailStrapiToken: process.env.EMAIL_STRAPI_TOKEN || '',
    },
  },

  /* Route Rules – Redirects */
  routeRules: {
    '/ueber-uns/mitglied-werden': { redirect: { to: '/mitmachen', statusCode: 301 } },
  },

  modules: ['@nuxtjs/strapi', '@nuxtjs/turnstile'],

  /* Cloudflare Turnstile Konfiguration */
  turnstile: {
    siteKey: '0x4AAAAAACZyLJxV7XmO-i75',
  },

  /* Strapi Modul Konfiguration */
  strapi: {
    url: process.env.NUXT_PUBLIC_STRAPI_URL || 'http://localhost:1337',
    prefix: '/api',
    admin: '/admin',
    version: 'v5',
    cookie: {},
    cookieName: 'strapi_jwt',
  },

  /**
   * Nitro Server (Container)
   */
  nitro: {
    host: '0.0.0.0',
    port: 3000,
  },

  /**
   * Vite (Dev only)
   */
  vite: {
    server: {
      allowedHosts: ['stuk.dev', 'dev.stuk-leipzig.de', 'stuk-leipzig.de'],
      watch: {
        usePolling: true,
      },
    },
    optimizeDeps: {
      include: ['marked'],
    },
  },

  /**
   * App Head
   */
  app: {
    head: {
      htmlAttrs: { lang: 'de' },
      title: 'StuK Leipzig – Dein Club in Leipzig',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'color-scheme', content: 'dark' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/logo.svg' },
      ],
    },
  },

  css: [
    // Gemeinsames StuK Design-System (Tokens + Base + Layout + Components)
    // aus der zentralen UI-Bibliothek @stuk/ui statt aus einer lokalen Kopie.
    '@stuk/ui/index.css',
  ],
})
