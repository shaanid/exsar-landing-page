import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    public: {
      contactEmail: process.env.CONTACT_TO_EMAIL || 'exactpowersolutons02@gmail.com',
      whatsappNumber: process.env.NUXT_PUBLIC_WHATSAPP_NUMBER || '918281812707',
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  app: {
    head: {
      title: 'Exsar Power Solutions | Sayok & Microtech Inverters, Adani Solar Panels',
      meta: [
        {
          name: 'description',
          content:
            'Exsar Power Solutions delivers reliable solar and backup power systems featuring Sayok and Microtech inverters and Adani solar panels for homes and businesses.',
        },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap',
        },
      ],
    },
  },
})
