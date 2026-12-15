<script setup lang="ts">
import { articles, articleCategories } from '~/data/articles'

useSeoMeta({
  title: 'Articles',
  description:
    "Articles de la Maison Sankofa : patrimoine ivoirien, littérature, awalé, langues et cultures de Côte d'Ivoire.",
})

const active = ref('Tout')

const filtered = computed(() => {
  const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date))
  return active.value === 'Tout' ? sorted : sorted.filter((a) => a.category === active.value)
})

const featured = computed(() => filtered.value[0])
const rest = computed(() => filtered.value.slice(1))
</script>

<template>
  <div class="page">
    <header class="page__hero pattern-akan">
      <div class="container">
        <span class="eyebrow">Journal de la Maison</span>
        <h1 class="page__title">Articles & réflexions</h1>
        <p class="page__lead">
          Patrimoine, littérature ivoirienne, cultures et coulisses de la Maison Sankofa —
          des textes courts pour penser et transmettre.
        </p>
      </div>
    </header>

    <section class="section">
      <div class="container">
        <div class="filter-row">
          <MskTag
            v-for="cat in articleCategories"
            :key="cat"
            clickable
            :active="active === cat"
            @click="active = cat"
          >
            {{ cat }}
          </MskTag>
        </div>

        <!-- Article vedette -->
        <nuxt-link v-if="featured" :to="`/articles/${featured.slug}`" class="featured">
          <img :src="featured.image" :alt="featured.title" />
          <div class="featured__body">
            <div class="featured__meta">
              <MskBadge tone="or">{{ featured.category }}</MskBadge>
              <span>{{ featured.dateLabel }} · {{ featured.readingTime }} de lecture</span>
            </div>
            <h2>{{ featured.title }}</h2>
            <p>{{ featured.excerpt }}</p>
            <span class="featured__more">Lire l'article →</span>
          </div>
        </nuxt-link>

        <div class="article-grid">
          <nuxt-link
            v-for="article in rest"
            :key="article.slug"
            :to="`/articles/${article.slug}`"
            class="article-card"
          >
            <img :src="article.image" :alt="article.title" loading="lazy" />
            <div class="article-card__body">
              <div class="article-card__meta">
                <MskBadge tone="or">{{ article.category }}</MskBadge>
                <span>{{ article.dateLabel }} · {{ article.readingTime }}</span>
              </div>
              <h3>{{ article.title }}</h3>
              <p>{{ article.excerpt }}</p>
            </div>
          </nuxt-link>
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

.featured {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 26px;
  align-items: center;
  border: 1px solid var(--msk-line);
  border-radius: var(--msk-r-lg);
  background: var(--msk-bg-2);
  overflow: hidden;
  margin-bottom: 30px;
  transition: border-color var(--msk-t), box-shadow var(--msk-t), transform var(--msk-t);

  &:hover {
    border-color: var(--msk-or);
    box-shadow: var(--msk-shadow-or);
    transform: translateY(-2px);
  }

  img {
    width: 100%;
    height: 100%;
    min-height: 260px;
    object-fit: cover;
  }

  &__body {
    padding: 26px 26px 26px 0;
  }

  &__meta {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 13px;
    color: var(--msk-text-3);
    margin-bottom: 12px;
  }

  h2 {
    font-size: clamp(22px, 2.6vw, 30px);
    margin-bottom: 10px;
  }

  p {
    color: var(--msk-text-2);
    margin-bottom: 16px;
  }

  &__more {
    font-family: var(--msk-font-title);
    font-weight: 700;
    color: var(--msk-or);
    font-size: 14.5px;
  }
}

.article-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.article-card {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--msk-line-soft);
  border-radius: var(--msk-r-lg);
  background: var(--msk-bg-2);
  overflow: hidden;
  transition: transform var(--msk-t), border-color var(--msk-t), box-shadow var(--msk-t);

  &:hover {
    transform: translateY(-4px);
    border-color: var(--msk-or);
    box-shadow: var(--msk-shadow-or);
  }

  img {
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
  }

  &__body {
    padding: 18px 20px 22px;
    display: flex;
    flex-direction: column;
    flex: 1;
  }

  &__meta {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 12.5px;
    color: var(--msk-text-3);
    margin-bottom: 10px;
    flex-wrap: wrap;
  }

  h3 {
    font-size: 18.5px;
    margin-bottom: 8px;
  }

  p {
    font-size: 14.5px;
    color: var(--msk-text-2);
    margin: 0;
  }
}

@media (max-width: 900px) {
  .featured {
    grid-template-columns: 1fr;

    &__body {
      padding: 0 22px 24px;
    }
  }

  .article-grid {
    grid-template-columns: 1fr;
  }
}
</style>
