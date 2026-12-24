<script setup lang="ts">
import { books, useBooks } from '~/data/books'

useSeoMeta({
  title: 'Bibliothèque',
  description:
    "La Bibliothèque de la Maison Sankofa — onglet principal dédié aux livres : Aya de Yopougon, Akissi, l'histoire de la Côte d'Ivoire, albums jeunesse et contes. Plus de 200 ouvrages à Cocody, Abidjan.",
})

const categories = ['Tous', 'BD', 'Histoire', 'Jeunesse', 'Roman', 'Conte']
const active = ref('Tous')

const filtered = computed(() =>
  active.value === 'Tous' ? useBooks() : useBooks().filter((b) => b.category === active.value),
)
</script>

<template>
  <div class="page">
    <header class="page__hero pattern-akan">
      <div class="container">
        <span class="eyebrow">Onglet principal — La bibliothèque</span>
        <h1 class="page__title">Lire la Côte d'Ivoire<br />à nos enfants</h1>
        <p class="page__lead">
          Bienvenue dans notre collection de livres : plus de 200 ouvrages qui racontent notre
          pays. Les aventures d'Aya à Yopougon, l'histoire de la Côte d'Ivoire, les contes de nos
          campagnes et les albums qui font rire les petits. Lecture sur place, matinées
          littéraires et ateliers d'écriture toute l'année.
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
            {{ cat }}
          </MskTag>
        </div>

        <div v-if="filtered.length" class="grid-3">
          <BookCard v-for="book in filtered" :key="book.id" :book="book" />
        </div>
        <MskEmptyState
          v-else
          icon="📚"
          title="Aucun ouvrage dans cette catégorie"
          description="Notre étagère s'étoffe chaque mois grâce à vos dons et dédicaces."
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
    max-width: 660px;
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
