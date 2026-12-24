<script setup lang="ts">
const config = useRuntimeConfig()

const year = new Date().getFullYear()

const cols = [
  {
    title: 'Maison Sankofa',
    links: [
      { to: '/', label: 'À propos de nous' },
      { to: '/contact', label: 'Nous trouver' },
      { to: '/contact', label: 'Nos horaires' },
    ],
  },
  {
    title: 'Découvrir',
    links: [
      { to: '/galerie', label: 'Galerie' },
      { to: '/actualite', label: 'Actualité / Événements' },
      { to: '/bibliotheque', label: 'Bibliothèque' },
    ],
  },
  {
    title: 'Boutique',
    links: [
      { to: '/articles', label: "Objets d'art en vente" },
      { to: '/actualite', label: "L'agenda culturel" },
      { to: '/galerie', label: 'La galerie' },
    ],
  },
]
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__top">
        <div class="footer__brand">
          <img src="/images/logo-sankofa.svg" alt="Logo Maison Sankofa" class="footer__logo" />
          <h3 class="footer__name">Maison <span class="text-or">Sankofa</span></h3>
          <p class="footer__baseline">
            Un espace culturel à Cocody où l'on vient parler d'art, de notre culture et de la
            société, en se reconnectant à nos racines.
          </p>
          <a
            :href="config.public.mapsDirections"
            target="_blank"
            rel="noopener"
            class="footer__address"
          >
            <span aria-hidden="true">📍</span> {{ config.public.address }}
          </a>
          <div class="footer__socials">
            <a
              :href="config.public.instagram"
              target="_blank"
              rel="noopener"
              class="footer__social"
              aria-label="Instagram Maison Sankofa"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4.5" />
                <circle cx="17.5" cy="6.5" r="1.4" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              :href="`https://wa.me/${config.public.phoneLink.replace('+', '')}`"
              target="_blank"
              rel="noopener"
              class="footer__social"
              aria-label="WhatsApp Maison Sankofa"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.7-1.2 1.3-1.9 1.4-.5.1-1.2.2-3.5-.7-2.9-1.2-4.8-4.2-4.9-4.4-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .7.5s.8 2 .9 2.2c.1.2.1.4 0 .6-.3.6-.7.9-.5 1.2.7 1.2 1.6 2 2.8 2.6.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.2 1c.3.2.5.3.6.4.1.2.1.7-.1 1.4Z" />
              </svg>
            </a>
            <a :href="`tel:${config.public.phoneLink}`" class="footer__social" aria-label="Téléphoner à la Maison Sankofa">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
              </svg>
            </a>
          </div>
        </div>

        <div v-for="col in cols" :key="col.title" class="footer__col">
          <h4 class="footer__col-title">{{ col.title }}</h4>
          <ul class="footer__list">
            <li v-for="link in col.links" :key="link.label">
              <nuxt-link :to="link.to" class="footer__link">{{ link.label }}</nuxt-link>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer__bottom">
        <p>© {{ year }} Maison Sankofa CI — {{ config.public.address }} · Préserver · Transmettre · Anticiper</p>
      </div>
    </div>
  </footer>
</template>

<style scoped lang="scss">
.footer {
  margin-top: 90px;
  border-top: 1px solid var(--msk-line-soft);
  background: var(--msk-bg-2);
  padding: 60px 0 26px;

  &__top {
    display: grid;
    grid-template-columns: 1.6fr repeat(4, 1fr);
    gap: 36px;
  }

  &__logo {
    width: 58px;
    height: 58px;
    border-radius: 14px;
    box-shadow: var(--msk-shadow-or);
    margin-bottom: 14px;
  }

  &__name {
    font-size: 22px;
    margin-bottom: 10px;
  }

  &__baseline {
    font-size: 14px;
    color: var(--msk-text-2);
  }

  &__address {
    display: inline-flex;
    align-items: flex-start;
    gap: 8px;
    margin-top: 14px;
    font-size: 13.5px;
    color: var(--msk-text-3);
    transition: color var(--msk-t);

    span {
      color: var(--msk-or);
      flex-shrink: 0;
    }

    &:hover {
      color: var(--msk-or);
    }
  }

  &__socials {
    display: flex;
    gap: 10px;
    margin-top: 18px;
  }

  &__social {
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    border: 1px solid var(--msk-line);
    color: var(--msk-text-2);
    transition: all var(--msk-t);

    &:hover {
      background: var(--msk-or);
      border-color: var(--msk-or);
      color: var(--msk-text-on-or);
      transform: translateY(-2px);
    }
  }

  &__col-title {
    font-size: 14px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--msk-or);
    margin-bottom: 16px;
  }

  &__list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  &__link {
    font-size: 14px;
    color: var(--msk-text-2);
    transition: color var(--msk-t), padding-left var(--msk-t);

    &:hover {
      color: var(--msk-or);
      padding-left: 4px;
    }
  }

  &__bottom {
    margin-top: 48px;
    padding-top: 22px;
    border-top: 1px solid var(--msk-line-soft);

    p {
      margin: 0;
      text-align: center;
      font-size: 13px;
      color: var(--msk-text-3);
    }
  }
}

@media (max-width: 900px) {
  .footer__top {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 560px) {
  .footer__top {
    grid-template-columns: 1fr;
  }
}
</style>
