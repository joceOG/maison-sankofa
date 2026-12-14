<script setup lang="ts">
const stats = [
  { value: '200+', label: "Livres sur l'histoire ivoirienne" },
  { value: '30+', label: 'Jeux traditionnels & modernes' },
  { value: '12+', label: 'Événements culturels par an' },
  { value: '3', label: 'Espaces de transmission' },
]
</script>

<template>
  <section class="hero">
    <div class="hero__glow hero__glow--1" aria-hidden="true" />
    <div class="hero__glow hero__glow--2" aria-hidden="true" />

    <div class="container hero__inner">
      <div class="hero__content">
        <span class="eyebrow">Maison Sankofa — Angré, Abidjan</span>
        <h1 class="hero__title">
          Préserver. Transmettre. <span class="text-or">Anticiper.</span>
        </h1>
        <p class="hero__subtitle">
          « Sankofa » : transmettre hier, inventer demain. Et si on voyageait ensemble à travers
          les trésors de la Côte d'Ivoire ? Jeux traditionnels, bibliothèque, causeries
          littéraires et ateliers culturels — un foyer du patrimoine au cœur d'Angré.
        </p>
        <div class="hero__actions">
          <MskButton to="/evenements" size="lg">Notre agenda culturel</MskButton>
          <MskButton to="/ludotheque" variant="outline" size="lg">Découvrir la ludothèque</MskButton>
        </div>
        <div class="hero__stats">
          <MskStat v-for="s in stats" :key="s.label" :value="s.value" :label="s.label" />
        </div>
      </div>

      <div class="hero__media">
        <div class="hero__frame">
          <img src="/images/photo-jeux.svg" alt="Jeux traditionnels ivoiriens de la Maison Sankofa : awalé, dames, ludo" />
          <div class="hero__frame-badge">
            <MskBadge tone="or">Espace jeux — maison Sankofa</MskBadge>
          </div>
        </div>
        <div class="hero__frame hero__frame--secondary">
          <img src="/images/photo-bibliotheque.svg" alt="Bibliothèque de livres ivoiriens de la Maison Sankofa" loading="lazy" />
        </div>
        <img src="/images/logo-sankofa.svg" alt="" class="hero__logo-float" aria-hidden="true" />
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.hero {
  position: relative;
  overflow: hidden;
  padding: 70px 0 40px;

  &__glow {
    position: absolute;
    border-radius: 50%;
    filter: blur(90px);
    opacity: 0.5;
    pointer-events: none;

    &--1 {
      width: 480px;
      height: 480px;
      background: var(--msk-or);
      opacity: 0.16;
      top: -160px;
      left: -120px;
    }

    &--2 {
      width: 420px;
      height: 420px;
      background: var(--msk-terra);
      opacity: 0.14;
      bottom: -180px;
      right: -100px;
    }
  }

  &__inner {
    position: relative;
    display: grid;
    grid-template-columns: 1.05fr 0.95fr;
    gap: 56px;
    align-items: center;
  }

  &__title {
    font-size: clamp(38px, 5.4vw, 62px);
    font-weight: 800;
    margin: 18px 0 20px;
    letter-spacing: -0.01em;
  }

  &__subtitle {
    font-size: 17.5px;
    color: var(--msk-text-2);
    max-width: 540px;
    margin-bottom: 30px;
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    margin-bottom: 40px;
  }

  &__stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    padding: 18px 0;
    border-top: 1px solid var(--msk-line-soft);
  }

  &__media {
    position: relative;
  }

  &__frame {
    position: relative;
    border-radius: var(--msk-r-lg);
    overflow: hidden;
    border: 1px solid var(--msk-line);
    box-shadow: var(--msk-shadow);
    transform: rotate(1.5deg);

    img {
      width: 100%;
      aspect-ratio: 4 / 3;
      object-fit: cover;
    }

    &-badge {
      position: absolute;
      bottom: 14px;
      left: 14px;
    }

    &--secondary {
      position: absolute;
      width: 46%;
      bottom: -30px;
      right: -14px;
      transform: rotate(-4deg);
      border: 3px solid var(--msk-bg);
      box-shadow: var(--msk-shadow-or);
      border-radius: var(--msk-r);
    }
  }

  &__logo-float {
    position: absolute;
    top: -26px;
    right: 26px;
    width: 74px;
    height: 74px;
    border-radius: 18px;
    box-shadow: var(--msk-shadow-or);
    transform: rotate(6deg);
  }
}

@media (max-width: 960px) {
  .hero__inner {
    grid-template-columns: 1fr;
    gap: 48px;
  }

  .hero__stats {
    grid-template-columns: repeat(2, 1fr);
  }

  .hero__frame--secondary {
    display: none;
  }
}
</style>
