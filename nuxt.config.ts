// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-01-01',
  devtools: { enabled: true },

  css: ['~/assets/css/main.scss'],

  // Auto-import des composants sans préfixe de dossier
  // (components/ui/MskButton.vue => <MskButton />)
  components: [{ path: '~/components', pathPrefix: false }],

  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      titleTemplate: '%s · Maison Sankofa',
      title: 'Maison Sankofa — Préserver. Transmettre. Anticiper.',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            "Maison Sankofa, centre culturel et ludique à Abidjan (Cocody Angré) : ludothèque de jeux traditionnels, bibliothèque ivoirienne, ateliers et événements culturels. Préserver. Transmettre. Anticiper.",
        },
        { name: 'theme-color', content: '#12100c' },
        { property: 'og:title', content: 'Maison Sankofa — Centre culturel & ludique à Abidjan' },
        {
          property: 'og:description',
          content:
            'Voyagez ensemble à travers les trésors de la Côte d\'Ivoire : jeux traditionnels, livres, causeries littéraires et ateliers culturels.',
        },
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: '/images/logo-sankofa.svg' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/images/logo-sankofa.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap',
        },
      ],
    },
  },

  runtimeConfig: {
    public: {
      // Contact Maison Sankofa (Angre, Cocody - Abidjan)
      phone: '07 88 61 62 62',
      phoneLink: '+2250788616262',
      instagram: 'https://www.instagram.com/maison_sankofa_ci',
      email: 'contact@maisonsankofa.ci',
    },
  },
})
