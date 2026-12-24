<script setup lang="ts">
import { gallery, galleryCategories, type GalleryItem } from '~/data/gallery'

useSeoMeta({
  title: 'Galerie',
  description:
    "Galerie de la Maison Sankofa — la Maison en aperçu : nos espaces, notre collection d'art sankofa et nos jeux, en images.",
})

const active = ref<'Collection' | 'Espaces' | 'Jeux' | null>(null)

const filtered = computed(() =>
  active.value ? gallery.filter((g) => g.category === active.value) : gallery,
)

const toggle = (cat: (typeof galleryCategories)[number]) => {
  active.value = active.value === cat ? null : cat
}

const selected = ref<GalleryItem | null>(null)
</script>

<template>
  <div class="page">
    <header class="page__hero pattern-akan">
      <div class="container">
        <span class="eyebrow">Galerie</span>
        <h1 class="page__title">La Maison en aperçu</h1>
        <p class="page__lead">
          Un aperçu de notre univers, classé en trois onglets : nos espaces, notre collection
          d'art sankofa, nos jeux. Les livres, eux, ont leur onglet dédié dans le menu :
          la <nuxt-link to="/bibliotheque" class="text-or">Bibliothèque</nuxt-link>.
        </p>
      </div>
    </header>

    <section class="section">
      <div class="container">
        <div class="filter-row">
          <MskTag
            v-for="cat in galleryCategories"
            :key="cat"
            clickable
            :active="active === cat"
            @click="toggle(cat)"
          >
            {{ cat }}
          </MskTag>
        </div>

        <div class="gallery-grid">
          <button
            v-for="item in filtered"
            :key="item.id"
            type="button"
            class="gallery-item"
            @click="selected = item"
          >
            <img :src="item.image" :alt="item.title" loading="lazy" />
            <div class="gallery-item__overlay">
              <MskBadge tone="or">{{ item.category }}</MskBadge>
              <span class="gallery-item__title">{{ item.title }}</span>
              <span class="gallery-item__zoom" aria-hidden="true">⤢ Voir</span>
            </div>
          </button>
        </div>
      </div>
    </section>

    <CtaSection />

    <!-- Visionneuse -->
    <MskModal :open="!!selected" :title="selected?.title" @close="selected = null">
      <template v-if="selected">
        <img :src="selected.image" :alt="selected.title" class="viewer__img" />
        <div class="viewer__meta">
          <MskBadge tone="or">{{ selected.category }}</MskBadge>
          <p class="viewer__desc">{{ selected.description }}</p>
        </div>
      </template>
    </MskModal>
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

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.gallery-item {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: 1px solid var(--msk-line-soft);
  border-radius: var(--msk-r-lg);
  overflow: hidden;
  background: var(--msk-bg-2);
  cursor: pointer;
  transition: transform var(--msk-t), border-color var(--msk-t), box-shadow var(--msk-t);

  img {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    transition: transform 0.5s ease;
  }

  &:hover {
    transform: translateY(-4px);
    border-color: var(--msk-or);
    box-shadow: var(--msk-shadow-or);

    img {
      transform: scale(1.06);
    }
  }

  &__overlay {
    position: absolute;
    inset: auto 0 0 0;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
    padding: 40px 16px 14px;
    background: linear-gradient(transparent, rgba(10, 8, 4, 0.85));
  }

  &__title {
    font-family: var(--msk-font-title);
    font-weight: 700;
    font-size: 15.5px;
    color: #f3ecdd;
    text-align: left;
  }

  &__zoom {
    font-size: 11px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--msk-or-l);
    opacity: 0;
    transition: opacity var(--msk-t);
  }

  &:hover &__zoom {
    opacity: 1;
  }
}

.viewer {
  &__img {
    width: 100%;
    border-radius: var(--msk-r);
    margin-bottom: 16px;
  }

  &__meta {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__desc {
    margin: 0;
    color: var(--msk-text-2);
    font-size: 15px;
  }
}

@media (max-width: 900px) {
  .gallery-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .gallery-grid {
    grid-template-columns: 1fr;
  }
}
</style>
