<script setup lang="ts">
import { events, type SankofaEvent } from '~/data/events'

useSeoMeta({
  title: 'Événements',
  description:
    "L'agenda culturel de la Maison Sankofa : causeries littéraires, immersions culturelles, théâtre-histoires et escapades au Banco. Réservation au 07 88 61 62 62.",
})

const typeLabels: Record<string, string> = {
  all: 'Tous',
  causerie: 'Causeries littéraires',
  atelier: 'Ateliers',
  immersion: 'Immersions culturelles',
  sortie: 'Sorties',
  conte: 'Contes & théâtre',
}

const active = ref('all')

const filtered = computed(() => {
  const list = active.value === 'all' ? events : events.filter((e) => e.type === active.value)
  return [...list].sort((a, b) => Number(a.past ?? false) - Number(b.past ?? false))
})

const tabs = Object.entries(typeLabels).map(([value, label]) => ({ value, label }))

const selected = ref<SankofaEvent | null>(null)

const config = useRuntimeConfig()

const priceLabel = (e: SankofaEvent) =>
  e.price === 0 ? 'Entrée libre' : e.priceLabel || `${e.price.toLocaleString('fr-FR')} FCFA`
</script>

<template>
  <div class="page">
    <header class="page__hero pattern-akan">
      <div class="container">
        <span class="eyebrow">Agenda culturel</span>
        <h1 class="page__title">Il se passe toujours<br />quelque chose à la Maison</h1>
        <p class="page__lead">
          Causeries littéraires avec des auteurs ivoiriens, immersions dans les langues et danses
          de chez nous, théâtre-histoires, matinées pour les enfants et escapades vertes au
          Banco. Réservez votre place et venez vivre la culture de l'intérieur.
        </p>
      </div>
    </header>

    <section class="section">
      <div class="container">
        <MskTabs v-model="active" :tabs="tabs" class="page__tabs" />

        <div v-if="filtered.length" class="grid-3">
          <EventCard
            v-for="event in filtered"
            :key="event.id"
            :event="event"
            @detail="selected = event"
          />
        </div>
        <MskEmptyState
          v-else
          icon="🎭"
          title="Aucun événement dans cette catégorie"
          description="Suivez-nous sur Instagram pour être les premiers informés des prochains rendez-vous."
        />
      </div>
    </section>

    <CtaSection />

    <!-- Modale programme -->
    <MskModal
      :open="!!selected"
      :title="selected?.title"
      @close="selected = null"
    >
      <template v-if="selected">
        <img :src="selected.image" :alt="selected.title" class="modal-img" />
        <MskBadge tone="or" class="modal-badge">{{ selected.dateLabel }} · {{ selected.time }}</MskBadge>
        <p class="modal-place">📍 {{ selected.place }} — <strong>{{ priceLabel(selected) }}</strong></p>
        <p class="modal-excerpt">{{ selected.excerpt }}</p>
        <h4 class="modal-sub">Au programme</h4>
        <MskTimeline
          :steps="selected.program.map((p, i) => ({ title: p, description: '', time: `Moment ${i + 1}` }))"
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
    margin-bottom: 34px;
  }
}

.section {
  padding: 56px 0 30px;
}

.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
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

@media (max-width: 960px) {
  .grid-3 {
    grid-template-columns: 1fr;
  }
}
</style>
