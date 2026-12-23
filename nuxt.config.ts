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
            "Maison Sankofa, un espace culturel à Cocody (Abidjan) où l'on vient parler d'art, de notre culture et de la société, en se reconnectant à nos racines : bibliothèque ivoirienne, causeries littéraires, boutique d'artisanat.",
        },
        { name: 'theme-color', content: '#12100c' },
        { property: 'og:title', content: 'Maison Sankofa — Centre culturel & ludique à Abidjan' },
        {
          property: 'og:description',
          content:
            "Un espace culturel à Cocody où l'on vient parler d'art, de culture et de société, en se reconnectant à nos racines.",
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
      // Contact Maison Sankofa (Cocody, Abidjan)
      phone: '07 88 61 62 62',
      phoneLink: '+2250788616262',
      instagram: 'https://www.instagram.com/maison_sankofa_ci',
      email: 'contact@maisonsankofa.ci',
      // Localisation Google Maps (166 Logements / Cité des Arts, Cocody)
      mapsEmbed: 'https://maps.google.com/maps?q=5.345322,-4.000585&z=16&hl=fr&output=embed',
      mapsDirections:
        'https://www.google.com/maps/dir/?api=1&destination=5.345322,-4.000585&destination_place_id=0xfc1eb569064803b:0xfe8f3ec7ff5797ea',
      // Adresse officielle
      address: "Cocody, 166 Logements (Cité des Arts), Bâtiment F, Appartement 93, près de l'INSAAC",
      addressShort: '166 Logements (Cité des Arts), près de l\'INSAAC — Cocody',
    },
  },
})
