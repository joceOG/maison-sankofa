<script setup lang="ts">
import { useGames } from '~/data/games'

useSeoMeta({
  title: 'Jeux',
  description:
    "Découvrez la collection de jeux de la Maison Sankofa : awalé, dames, petits chevaux, jeux d'adresse en bois artisanal et devinettes traditionnelles ivoiriennes.",
})

const categories = ['Tous', 'jeu traditionnel', 'jeu de société', 'jeu en bois', 'jeu de réflexion']
const active = ref('Tous')

const filtered = computed(() =>
  active.value === 'Tous' ? useGames() : useGames().filter((g) => g.category === active.value),
)
</script>

<template>
  <div class="page">
    <header class="page__hero pattern-akan">
      <div class="container">
        <span class="eyebrow">Nos espaces — La collection de jeux</span>
        <h1 class="page__title">Jouer, c'est déjà transmettre</h1>
        <p class="page__lead">
          Dans notre salon aux coussins kente et wax, les jeux de nos grands-parents côtoient les
          classiques des familles d'aujourd'hui. Tout est en bois massif, façonné par des artisans
          ivoiriens — et tout se joue ensemble.
        </p>
      </div>
    </header>

    <section class="section">
      <div class="container">
        <div class="filter-row">
          <MskTag
            v-for="cat in categories"
            :key="cat"
            clickable
            :active="active === cat"
            @click="active = cat"
          >
            {{ cat.charAt(0).toUpperCase() + cat.slice(1) }}
          </MskTag>
        </div>

        <div v-if="filtered.length" class="grid-3">
          <GameCard v-for="game in filtered" :key="game.id" :game="game" />
        </div>
        <MskEmptyState
          v-else
          icon="🎲"
          title="Aucun jeu dans cette catégorie pour l'instant"
          description="Notre collection s'agrandit chaque mois. Revenez bientôt ou venez découvrir nos autres espaces !"
        />
      </div>
    </section>

    <CtaSection />
  </div>
</template>

<style scoped lang="scss">
.page {
  &__hero {
    padding: 80px 0 60px;
    border-bottom: 1px solid var(--msk-line-soft);
  }

  &__title {
    font-size: clamp(32px, 5vw, 52px);
    font-weight: 800;
    margin: 16px 0 14px;
  }

  &__lead {
    max-width: 640px;
    color: var(--msk-text-2);
    font-size: 17px;
    margin: 0;
  }
}

.section {
  padding: 56px 0 30px;
}

.filter-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 34px;
}

.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

@media (max-width: 960px) {
  .grid-3 {
    grid-template-columns: 1fr;
  }
}
</style>
