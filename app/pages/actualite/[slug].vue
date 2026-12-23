<script setup lang="ts">
import { posts } from '~/data/actualites'

const route = useRoute()

const article = posts.find((a) => a.slug === route.params.slug)

if (!article) {
  throw createError({ statusCode: 404, statusMessage: 'Article introuvable', fatal: true })
}

useSeoMeta({
  title: article.title,
  description: article.excerpt,
})

const related = articles
  .filter((a) => a.slug !== article.slug && a.category === article.category)
  .slice(0, 2)
const suggestions = related.length ? related : articles.filter((a) => a.slug !== article.slug).slice(0, 2)
</script>

<template>
  <div v-if="article" class="page">
    <article class="post">
      <header class="post__head container">
        <nuxt-link to="/articles" class="post__back">← Tous les articles</nuxt-link>
        <MskBadge tone="or">{{ article.category }}</MskBadge>
        <h1 class="post__title">{{ article.title }}</h1>
        <p class="post__meta">{{ article.dateLabel }} · {{ article.readingTime }} de lecture · Maison Sankofa</p>
      </header>

      <div class="container">
        <img :src="article.image" :alt="article.title" class="post__cover" />
      </div>

      <div class="post__body container">
        <MskDivider ornament class="post__divider" />
        <p v-for="(parag, i) in article.content" :key="i" class="post__parag">{{ parag }}</p>
        <MskDivider ornament class="post__divider" />
        <p class="post__sign">
          <strong>✦ Maison Sankofa</strong> — 166 Logements (Cité des Arts), près de l'INSAAC, Cocody, Abidjan ·
          Préserver · Transmettre · Anticiper
        </p>
      </div>
    </article>

    <section class="section">
      <div class="container">
        <MskSectionTitle eyebrow="À lire aussi" title="Autres articles" align="left" />
        <div class="suggestions">
          <nuxt-link
            v-for="s in suggestions"
            :key="s.slug"
            :to="`/actualite/${s.slug}`"
            class="suggestion"
          >
            <img :src="s.image" :alt="s.title" loading="lazy" />
            <div>
              <small>{{ s.dateLabel }} · {{ s.readingTime }}</small>
              <h4>{{ s.title }}</h4>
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
    padding-top: 40px;
  }
}

.post {
  &__head {
    padding-top: 40px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  &__back {
    font-size: 14px;
    color: var(--msk-text-3);
    margin-bottom: 18px;
    transition: color var(--msk-t);

    &:hover {
      color: var(--msk-or);
    }
  }

  &__title {
    font-size: clamp(28px, 4.4vw, 46px);
    font-weight: 800;
    margin: 14px 0 10px;
    max-width: 820px;
  }

  &__meta {
    color: var(--msk-text-3);
    font-size: 14px;
    margin-bottom: 26px;
  }

  &__cover {
    width: 100%;
    max-height: 420px;
    object-fit: cover;
    border-radius: var(--msk-r-lg);
    border: 1px solid var(--msk-line-soft);
    box-shadow: var(--msk-shadow);
  }

  &__body {
    max-width: 760px;
    padding-bottom: 20px;
  }

  &__divider {
    margin: 34px 0;
  }

  &__parag {
    font-size: 16.5px;
    line-height: 1.85;
    color: var(--msk-text-2);
    margin-bottom: 22px;
  }

  &__sign {
    color: var(--msk-text-3);
    font-size: 14.5px;

    strong {
      color: var(--msk-or);
      font-family: var(--msk-font-title);
    }
  }
}

.section {
  padding: 56px 0 30px;
}

.suggestions {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.suggestion {
  display: flex;
  gap: 16px;
  align-items: center;
  padding: 14px;
  border: 1px solid var(--msk-line-soft);
  border-radius: var(--msk-r-lg);
  background: var(--msk-bg-2);
  transition: border-color var(--msk-t), transform var(--msk-t);

  &:hover {
    border-color: var(--msk-or);
    transform: translateY(-2px);
  }

  img {
    width: 130px;
    height: 88px;
    object-fit: cover;
    border-radius: var(--msk-r);
    flex-shrink: 0;
  }

  small {
    color: var(--msk-text-3);
    font-size: 12px;
  }

  h4 {
    margin: 4px 0 0;
    font-size: 16px;
  }
}

@media (max-width: 700px) {
  .suggestions {
    grid-template-columns: 1fr;
  }
}
</style>
