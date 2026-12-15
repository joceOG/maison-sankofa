<script setup lang="ts">
const config = useRuntimeConfig()
const route = useRoute()

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/galerie', label: 'Galerie' },
  { to: '/articles', label: 'Articles' },
  { to: '/ludotheque', label: 'Ludothèque' },
  { to: '/evenements', label: 'Événements' },
  { to: '/contact', label: 'Contact' },
]

const open = ref(false)

// Ferme le menu mobile à chaque navigation
watch(() => route.fullPath, () => (open.value = false))

const scrollY = ref(0)
const onScroll = () => (scrollY.value = window.scrollY)
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="nav" :class="{ 'nav--scrolled': scrollY > 10 }">
    <div class="container nav__inner">
      <nuxt-link to="/" class="nav__brand" aria-label="Maison Sankofa — Accueil">
        <img src="/images/logo-sankofa.svg" alt="" class="nav__logo" />
        <span class="nav__brand-text">
          <strong>Maison Sankofa</strong>
          <small>Préserver · Transmettre · Anticiper</small>
        </span>
      </nuxt-link>

      <nav class="nav__links" aria-label="Navigation principale">
        <nuxt-link
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="nav__link"
          :class="{ 'nav__link--active': route.path === link.to }"
        >
          {{ link.label }}
        </nuxt-link>
      </nav>

      <div class="nav__actions">
        <a
          :href="`tel:${config.public.phoneLink}`"
          class="nav__phone"
          :aria-label="`Appeler le ${config.public.phone}`"
        >
          <span aria-hidden="true">✆</span> {{ config.public.phone }}
        </a>
        <nuxt-link to="/evenements" class="nav__cta">Réserver un espace</nuxt-link>
      </div>

      <button
        type="button"
        class="nav__burger"
        :class="{ 'nav__burger--open': open }"
        :aria-expanded="open"
        aria-label="Ouvrir le menu"
        @click="open = !open"
      >
        <span /><span /><span />
      </button>
    </div>

    <Transition name="nav-drawer">
      <nav v-if="open" class="nav__mobile" aria-label="Navigation mobile">
        <nuxt-link v-for="link in links" :key="link.to" :to="link.to" class="nav__mobile-link">
          {{ link.label }}
        </nuxt-link>
        <a :href="`tel:${config.public.phoneLink}`" class="nav__mobile-phone">✆ {{ config.public.phone }}</a>
      </nav>
    </Transition>
  </header>
</template>

<style scoped lang="scss">
.nav {
  position: sticky;
  top: 0;
  z-index: 100;
  background: color-mix(in srgb, var(--msk-bg) 82%, transparent);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid transparent;
  transition: border-color var(--msk-t), background var(--msk-t);

  &--scrolled {
    border-bottom-color: var(--msk-line-soft);
  }

  &__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    height: 76px;
  }

  &__brand {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  &__logo {
    width: 46px;
    height: 46px;
    border-radius: 12px;
    object-fit: cover;
    box-shadow: var(--msk-shadow-or);
  }

  &__brand-text {
    display: flex;
    flex-direction: column;
    line-height: 1.2;

    strong {
      font-family: var(--msk-font-title);
      font-size: 17px;
      letter-spacing: 0.04em;
      color: var(--msk-text);
    }

    small {
      font-size: 10.5px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--msk-or);
    }
  }

  &__links {
    display: flex;
    gap: 6px;
  }

  &__link {
    padding: 9px 16px;
    border-radius: 999px;
    font-size: 14.5px;
    font-weight: 500;
    color: var(--msk-text-2);
    transition: all var(--msk-t);

    &:hover {
      color: var(--msk-or);
      background: var(--msk-or-soft);
    }

    &--active {
      color: var(--msk-or);
      background: var(--msk-or-soft);
      font-weight: 600;
    }
  }

  &__actions {
    display: flex;
    align-items: center;
    gap: 18px;
  }

  &__phone {
    font-size: 14px;
    font-weight: 600;
    color: var(--msk-text-2);
    transition: color var(--msk-t);

    &:hover {
      color: var(--msk-or);
    }
  }

  &__cta {
    padding: 11px 22px;
    border-radius: 999px;
    background: linear-gradient(135deg, var(--msk-or-l), var(--msk-or) 55%, var(--msk-or-d));
    color: var(--msk-text-on-or);
    font-family: var(--msk-font-title);
    font-size: 14px;
    font-weight: 700;
    box-shadow: var(--msk-shadow-or);
    transition: filter var(--msk-t), transform var(--msk-t);

    &:hover {
      filter: brightness(1.06);
      transform: translateY(-1px);
    }
  }

  &__burger {
    display: none;
    flex-direction: column;
    justify-content: center;
    gap: 5px;
    width: 44px;
    height: 44px;
    padding: 10px;
    border: 1px solid var(--msk-line);
    border-radius: var(--msk-r-sm);
    background: var(--msk-bg-2);
    cursor: pointer;

    span {
      display: block;
      height: 2px;
      border-radius: 2px;
      background: var(--msk-or);
      transition: transform var(--msk-t), opacity var(--msk-t);
    }

    &--open span:nth-child(1) {
      transform: translateY(7px) rotate(45deg);
    }
    &--open span:nth-child(2) {
      opacity: 0;
    }
    &--open span:nth-child(3) {
      transform: translateY(-7px) rotate(-45deg);
    }
  }

  &__mobile {
    display: flex;
    flex-direction: column;
    padding: 12px 20px 24px;
    border-top: 1px solid var(--msk-line-soft);
    background: var(--msk-bg);
  }

  &__mobile-link {
    padding: 14px 8px;
    font-family: var(--msk-font-title);
    font-size: 17px;
    font-weight: 600;
    color: var(--msk-text);
    border-bottom: 1px solid var(--msk-line-soft);

    &:hover {
      color: var(--msk-or);
    }
  }

  &__mobile-phone {
    margin-top: 18px;
    padding: 14px;
    border-radius: 999px;
    text-align: center;
    background: var(--msk-or);
    color: var(--msk-text-on-or);
    font-weight: 700;
  }

  &-drawer-enter-active,
  &-drawer-leave-active {
    transition: opacity 0.18s ease, transform 0.18s ease;
  }
  &-drawer-enter-from,
  &-drawer-leave-to {
    opacity: 0;
    transform: translateY(-8px);
  }
}

@media (max-width: 1000px) {
  .nav__links,
  .nav__actions {
    display: none;
  }
  .nav__burger {
    display: flex;
  }
}
</style>
