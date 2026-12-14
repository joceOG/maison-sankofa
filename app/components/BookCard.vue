<script setup lang="ts">
import type { SankofaBook } from '~/data/books'

defineProps<{ book: SankofaBook }>()

const categoryTone: Record<SankofaBook['category'], 'or' | 'green' | 'blue' | 'red' | 'neutral'> = {
  BD: 'or',
  Histoire: 'green',
  Jeunesse: 'blue',
  Roman: 'red',
  Conte: 'neutral',
}
</script>

<template>
  <MskCard variant="elevated" hoverable class="book-card">
    <div class="book-card__cover">
      <span class="book-card__spine" aria-hidden="true" />
      <div class="book-card__cover-content">
        <small class="book-card__maison">Maison Sankofa</small>
        <h4>{{ book.title }}</h4>
        <span class="book-card__cover-author">{{ book.author || 'Littérature ivoirienne' }}</span>
      </div>
    </div>
    <div class="book-card__body">
      <div class="book-card__badges">
        <MskBadge :tone="categoryTone[book.category]">{{ book.category }}</MskBadge>
        <MskBadge tone="neutral">{{ book.ageLabel }}</MskBadge>
      </div>
      <h3 class="book-card__title">{{ book.title }}</h3>
      <p v-if="book.author" class="book-card__author">par {{ book.author }}</p>
      <p class="book-card__excerpt">{{ book.excerpt }}</p>
    </div>
  </MskCard>
</template>

<style scoped lang="scss">
.book-card {
  display: flex;
  flex-direction: column;

  :deep(.msk-card__body) {
    padding: 16px 20px 22px;
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  &__cover {
    position: relative;
    aspect-ratio: 4 / 3;
    margin: -1px -1px 0;
    overflow: hidden;
    border-radius: var(--msk-r-lg) var(--msk-r-lg) 0 0;
    background: linear-gradient(150deg, #2a2010 0%, #4a3712 55%, var(--msk-terra-d) 130%);
    display: flex;
    align-items: center;
    justify-content: center;

    // motif kente subtil en bas de couverture
    &::after {
      content: '';
      position: absolute;
      inset: auto 0 0 0;
      height: 26px;
      background-image: repeating-linear-gradient(
        90deg,
        rgba(212, 160, 23, 0.6) 0 10px,
        rgba(181, 84, 28, 0.6) 10px 20px,
        rgba(243, 236, 221, 0.35) 20px 22px,
        rgba(24, 18, 8, 0.6) 22px 30px
      );
      opacity: 0.55;
    }
  }

  &__spine {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 8px;
    background: rgba(0, 0, 0, 0.35);
  }

  &__cover-content {
    text-align: center;
    padding: 16px;
    color: #f3ecdd;

    h4 {
      font-size: 19px;
      margin: 8px 0;
      color: inherit;
    }
  }

  &__maison {
    font-size: 10px;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: var(--msk-or-l);
  }

  &__cover-author {
    font-size: 11.5px;
    opacity: 0.8;
  }

  &__badges {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 12px;
  }

  &__title {
    font-size: 18px;
    margin-bottom: 4px;
  }

  &__author {
    font-size: 13px;
    font-style: italic;
    color: var(--msk-text-3);
    margin-bottom: 10px;
  }

  &__excerpt {
    font-size: 14px;
    color: var(--msk-text-2);
    margin: 0;
  }
}
</style>
