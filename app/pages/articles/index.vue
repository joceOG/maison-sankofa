<script setup lang="ts">
import { products, productCategories } from '~/data/produits'

useSeoMeta({
  title: 'Articles — Boutique d\'art',
  description:
    "Boutique de la Maison Sankofa : porte-clés africains en bois, T-shirts, awalés, statuettes, tissus wax et artisanat ivoirien. Commande par WhatsApp.",
})

const active = ref<typeof productCategories[number]>('Tout')

const filtered = computed(() =>
  active.value === 'Tout' ? products : products.filter((p) => p.category === active.value),
)
</script>

<template>
  <div class="page">
    <header class="page__hero pattern-akan">
      <div class="container">
        <span class="eyebrow">Articles — Objets d'art en vente</span>
        <h1 class="page__title">La boutique de la Maison</h1>
        <p class="page__lead">
          L'artisanat ivoirien sélectionné par nos soins : bois sculpté, tissus wax et kente,
          jeux traditionnels et accessoires. Chaque achat soutient nos artisans et nos ateliers
          culturels. Ajoutez au panier, commandez sur WhatsApp — simple et humain.
        </p>
      </div>
    </header>

    <section class="section">
      <div class="container">
        <div class="filter-row">
          <MskTag
            v-for="cat in productCategories"
            :key="cat"
            clickable
            :active="active === cat"
            @click="active = cat"
          >
            {{ cat }}
          </MskTag>
        </div>

        <div class="shop-grid">
          <ProductCard v-for="product in filtered" :key="product.id" :product="product" />
        </div>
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
    max-width: 680px;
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

.shop-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

@media (max-width: 1080px) {
  .shop-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 860px) {
  .shop-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .shop-grid {
    grid-template-columns: 1fr;
  }
}
</style>
