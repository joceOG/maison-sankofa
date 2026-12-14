<script setup lang="ts">
import type { SankofaEvent } from '~/data/events'

const props = defineProps<{ event: SankofaEvent; openDetail?: boolean }>()

const emit = defineEmits<{ detail: [] }>()

const config = useRuntimeConfig()

const typeLabels: Record<string, string> = {
  causerie: 'Causerie littéraire',
  atelier: 'Atelier',
  immersion: 'Immersion culturelle',
  sortie: 'Sortie',
  conte: 'Conte & théâtre',
}

const priceLabel = computed(() =>
  props.event.price === 0 ? 'Entrée libre' : props.event.priceLabel || `${props.event.price.toLocaleString('fr-FR')} FCFA`,
)

const whatsappLink = computed(() => {
  const msg = encodeURIComponent(`Bonjour Maison Sankofa, je souhaite m'inscrire à l'événement « ${props.event.title} » (${props.event.dateLabel}).`)
  return `https://wa.me/${String(config.public.phoneLink).replace('+', '')}?text=${msg}`
})
</script>

<template>
  <MskCard variant="elevated" hoverable class="event-card" :class="{ 'event-card--featured': event.featured }">
    <div class="event-card__media">
      <img :src="event.image" :alt="event.title" loading="lazy" />
      <div class="event-card__date">
        <span class="event-card__date-label">{{ event.dateLabel }}</span>
      </div>
      <MskBadge :tone="event.past ? 'neutral' : 'green'" class="event-card__status">
        {{ event.past ? 'Passé' : 'À venir' }}
      </MskBadge>
    </div>

    <div class="event-card__body">
      <MskBadge tone="or">{{ typeLabels[event.type] }}</MskBadge>
      <h3 class="event-card__title">{{ event.title }}</h3>
      <p class="event-card__excerpt">{{ event.excerpt }}</p>

      <ul class="event-card__infos">
        <li><span aria-hidden="true">🕓</span> {{ event.time }}</li>
        <li><span aria-hidden="true">📍</span> {{ event.place }}</li>
        <li><span aria-hidden="true">🎟️</span> {{ priceLabel }}</li>
      </ul>

      <div class="event-card__actions">
        <MskButton v-if="!event.past" :href="whatsappLink" size="sm">S'inscrire</MskButton>
        <MskButton variant="outline" size="sm" @click="emit('detail')">Voir le programme</MskButton>
      </div>
    </div>
  </MskCard>
</template>

<style scoped lang="scss">
.event-card {
  display: flex;
  flex-direction: column;

  &--featured {
    border-color: var(--msk-or);
  }

  :deep(.msk-card__body) {
    padding: 0 20px 22px;
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  &__media {
    position: relative;
    margin: -1px;
    margin-bottom: 16px;
    overflow: hidden;
    border-radius: var(--msk-r-lg) var(--msk-r-lg) 0 0;

    img {
      width: 100%;
      aspect-ratio: 16 / 9;
      object-fit: cover;
      transition: transform 0.5s ease;
    }

    &:hover img {
      transform: scale(1.05);
    }
  }

  &__date {
    position: absolute;
    left: 14px;
    bottom: 14px;
    padding: 8px 14px;
    border-radius: var(--msk-r-sm);
    background: color-mix(in srgb, var(--msk-bg) 78%, transparent);
    backdrop-filter: blur(8px);
    border: 1px solid var(--msk-line);
  }

  &__date-label {
    font-family: var(--msk-font-title);
    font-size: 12.5px;
    font-weight: 700;
    color: var(--msk-or);
    letter-spacing: 0.06em;
  }

  &__status {
    position: absolute;
    top: 14px;
    right: 14px;
    background: color-mix(in srgb, var(--msk-bg) 75%, transparent);
    backdrop-filter: blur(6px);
  }

  &__title {
    font-size: 20px;
    margin: 12px 0 8px;
  }

  &__excerpt {
    font-size: 14.5px;
    color: var(--msk-text-2);
    margin-bottom: 14px;
  }

  &__infos {
    list-style: none;
    margin: 0 0 18px;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 7px;
    font-size: 13.5px;
    color: var(--msk-text-2);

    li span {
      color: var(--msk-or);
      margin-right: 4px;
    }
  }

  &__actions {
    margin-top: auto;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
}
</style>
