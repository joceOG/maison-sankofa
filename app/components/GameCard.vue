<script setup lang="ts">
import type { SankofaGame } from '~/data/games'

defineProps<{ game: SankofaGame }>()
</script>

<template>
  <MskCard variant="elevated" hoverable class="game-card">
    <div class="game-card__media">
      <img :src="game.image" :alt="game.name" loading="lazy" />
      <MskBadge tone="or" class="game-card__category">{{ game.category }}</MskBadge>
    </div>
    <div class="game-card__body">
      <div class="game-card__meta">
        <span>👥 {{ game.players }}</span>
        <span>🎂 {{ game.ageLabel }}</span>
      </div>
      <h3 class="game-card__title">{{ game.name }}</h3>
      <p class="game-card__origin">{{ game.origin }}</p>
      <p class="game-card__desc">{{ game.description }}</p>
    </div>
  </MskCard>
</template>

<style scoped lang="scss">
.game-card {
  display: flex;
  flex-direction: column;

  :deep(.msk-card__body) {
    padding: 0 20px 22px;
    display: flex;
    flex-direction: column;
    flex: 1;
  }

  &__media {
    position: relative;
    margin: -1px;
    margin-bottom: 16px;
    overflow: hidden;
    border-radius: var(--msk-r-lg) var(--msk-r-lg) 0 0;

    img {
      width: 100%;
      aspect-ratio: 16 / 10;
      object-fit: cover;
      transition: transform 0.5s ease;
    }

    &:hover img {
      transform: scale(1.05);
    }
  }

  &__category {
    position: absolute;
    top: 14px;
    left: 14px;
    background: color-mix(in srgb, var(--msk-bg) 75%, transparent);
    backdrop-filter: blur(6px);
  }

  &__meta {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 16px;
    font-size: 12.5px;
    color: var(--msk-text-3);
    margin-bottom: 10px;
  }

  &__title {
    font-size: 20px;
    margin-bottom: 4px;
  }

  &__origin {
    font-size: 12.5px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--msk-or);
    margin-bottom: 10px;
    font-weight: 600;
  }

  &__desc {
    font-size: 14.5px;
    color: var(--msk-text-2);
    margin: 0;
  }
}
</style>
