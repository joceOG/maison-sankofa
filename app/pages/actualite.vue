<script setup lang="ts">
import { events } from '~/data/events'
import { posts, postCategories } from '~/data/actualites'

useSeoMeta({
  title: 'Actualité',
  description:
    "Toute l'actualité de la Maison Sankofa : agenda culturel (causeries, immersions, escapades) et articles du journal de la Maison.",
})

const tab = ref('agenda')

const tabs = [
  { value: 'agenda', label: 'Agenda culturel' },
  { value: 'journal', label: 'Journal de la Maison' },
]

const sortedEvents = [...events].sort((a, b) => Number(a.past ?? false) - Number(b.past ?? false))

const config = useRuntimeConfig()

const postFilter = ref('Tout')
const filteredPosts = computed(() => {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date))
  return postFilter.value === 'Tout' ? sorted : sorted.filter((p) => p.category === postFilter.value)
})

const priceLabel = (e: (typeof events)[number]) =>
  e.price === 0 ? 'Entrée libre' : e.priceLabel || `${e.price.toLocaleString('fr-FR')} FCFA`

const selectedEvent = ref<(typeof events)[number] | null>(null)
</script>

<template>
  <div class="page">
    <header class="page__hero pattern-akan">
      <div class="container">
        <span class="eyebrow">Actualité</span>
        <h1 class="page__title">Il se passe toujours<br />quelque chose à la Maison</h1>
        <p class="page__lead">
          Causeries littéraires, immersions culturelles, escapades au Banco — et notre journal
          du patrimoine ivoirien. Réservez, lisez, venez.
        </p>
      </div>
    </header>

    <section class="section">
      <div class="container">
        <MskTabs v-model="tab" :tabs="tabs" class="page__tabs" />

        <!-- AGENDA CULTUREL -->
        <template v-if="tab === 'agenda'">
          <div class="grid-3">
            <EventCard v-for="event in sortedEvents" :key="event.id" :event="event" @detail="selectedEvent = event" />
          </div>
        </template>

        <!-- JOURNAL DE LA MAISON -->
        <template v-else>
          <div class="filter-row">
            <MskTag
              v-for="cat in postCategories"
              :key="cat"
              clickable
              :active="postFilter === cat"
              @click="postFilter = cat"
            >
              {{ cat }}
            </MskTag>
          </div>

          <nuxt-link v-if="filteredPosts[0]" :to="`/actualite/${filteredPosts[0].slug}`" class="featured">
            <img :src="filteredPosts[0].image" :alt="filteredPosts[0].title" />
            <div class="featured__body">
              <div class="featured__meta">
                <MskBadge tone="or">{{ filteredPosts[0].category }}</MskBadge>
                <span>{{ filteredPosts[0].dateLabel }} · {{ filteredPosts[0].readingTime }} de lecture</span>
              </div>
              <h2>{{ filteredPosts[0].title }}</h2>
              <p>{{ filteredPosts[0].excerpt }}</p>
              <span class="featured__more">Lire l'article →</span>
            </div>
          </nuxt-link>

          <div class="post-grid">
            <nuxt-link
              v-for="post in filteredPosts.slice(1)"
              :key="post.slug"
              :to="`/actualite/${post.slug}`"
              class="post-card"
            >
              <img :src="post.image" :alt="post.title" loading="lazy" />
              <div class="post-card__body">
                <div class="post-card__meta">
                  <MskBadge tone="or">{{ post.category }}</MskBadge>
                  <span>{{ post.dateLabel }} · {{ post.readingTime }}</span>
                </div>
                <h3>{{ post.title }}</h3>
                <p>{{ post.excerpt }}</p>
              </div>
            </nuxt-link>
          </div>
        </template>
      </div>
    </section>

    <CtaSection />

    <!-- Modale programme -->
    <MskModal :open="!!selectedEvent" :title="selectedEvent?.title" @close="selectedEvent = null">
      <template v-if="selectedEvent">
        <img :src="selectedEvent.image" :alt="selectedEvent.title" class="modal-img" />
        <MskBadge tone="or" class="modal-badge">{{ selectedEvent.dateLabel }} · {{ selectedEvent.time }}</MskBadge>
        <p class="modal-place">📍 {{ selectedEvent.place }} — <strong>{{ priceLabel(selectedEvent) }}</strong></p>
        <p class="modal-excerpt">{{ selectedEvent.excerpt }}</p>
        <h4 class="modal-sub">Au programme</h4>
        <MskTimeline
          :steps="selectedEvent.program.map((p, i) => ({ title: p, description: '', time: `Moment ${i + 1}` }))"
        />
      </template>
      <template #footer>
        <MskButton block :href="`tel:${config.public.phoneLink}`">
          Réserver au {{ config.public.phone }}
        </MskButton>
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
    max-width: 660px;
    color: var(--msk-text-2);
    font-size: 17px;
    margin: 0;
  }

  &__tabs {
    margin-bottom: 36px;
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

.post-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.post-card {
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
    flex: 1;
    display: flex;
    flex-direction: column;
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

@media (max-width: 960px) {
  .grid-3,
  .post-grid {
    grid-template-columns: 1fr;
  }

  .featured {
    grid-template-columns: 1fr;

    &__body {
      padding: 0 22px 24px;
    }
  }
}

.modal-img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: var(--msk-r);
  margin-bottom: 16px;
}

.modal-badge {
  margin-bottom: 10px;
}

.modal-place {
  color: var(--msk-text-2);
  font-size: 14.5px;
  margin: 0 0 12px;
}

.modal-excerpt {
  color: var(--msk-text-2);
  font-size: 15px;
}

.modal-sub {
  font-size: 17px;
  margin: 18px 0 14px;
}
</style>
