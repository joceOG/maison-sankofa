<script setup lang="ts">
const spaces = [
  {
    to: '/bibliotheque',
    icon: '📚',
    title: 'Bibliothèque',
    text: "Plus de 200 ouvrages : BD (Aya de Yopougon, Akissi), livres d'histoire de la Côte d'Ivoire, albums jeunesse et contes — pour enfants et adultes.",
  },
  {
    to: '/articles',
    icon: '🧺',
    title: 'Boutique',
    text: "Objets d'art en vente : porte-clés africains en bois, T-shirts, statuettes, tissus wax et pièces d'artisanat. Commande simple par WhatsApp.",
  },
  {
    to: '/actualite',
    icon: '🎭',
    title: 'Actualité / Événements',
    text: "Causeries littéraires, immersions culturelles (langues, devinettes, danses & rythmes), théâtre-histoires et escapades nature au Banco.",
  },
]
</script>

<template>
  <section class="spaces section">
    <div class="container">
      <MskSectionTitle
        eyebrow="Nos espaces"
        title="Trois portes vers nos racines"
        subtitle="La Maison Sankofa est un espace culturel à Cocody : on y lit, on y écoute, on y parle d'art et de société — et surtout, on y transmet."
      />

      <div class="spaces__grid spaces__grid--4">
        <nuxt-link v-for="space in spaces" :key="space.title" :to="space.to" class="spaces__card">
          <MskCard variant="elevated" hoverable class="spaces__card-inner">            <span class="spaces__icon" aria-hidden="true">{{ space.icon }}</span>
            <h3>{{ space.title }}</h3>
            <p>{{ space.text }}</p>
            <span class="spaces__more">Découvrir →</span>
          </MskCard>
        </nuxt-link>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.section {
  padding: 70px 0 30px;
}

.spaces {
  &__grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
  }

  &__card-inner {
    height: 100%;
    display: flex;
    flex-direction: column;

    h3 {
      font-size: 22px;
      margin: 12px 0 8px;
    }

    p {
      font-size: 14.5px;
      color: var(--msk-text-2);
      margin-bottom: 18px;
      flex: 1;
    }
  }

  &__icon {
    font-size: 34px;
    display: block;
  }

  &__more {
    font-family: var(--msk-font-title);
    font-size: 14px;
    font-weight: 700;
    color: var(--msk-or);
  }
}

@media (max-width: 900px) {
  .spaces__grid {
    grid-template-columns: 1fr;
  }
}
</style>
