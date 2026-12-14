<script setup lang="ts">
export interface TimelineStep {
  title: string
  description: string
  time?: string
}
defineProps<{ steps: TimelineStep[] }>()
</script>

<template>
  <ol class="msk-timeline">
    <li v-for="(step, i) in steps" :key="i" class="msk-timeline__item">
      <span class="msk-timeline__dot" aria-hidden="true">{{ i + 1 }}</span>
      <div class="msk-timeline__content">
        <div class="msk-timeline__head">
          <h4 class="msk-timeline__title">{{ step.title }}</h4>
          <span v-if="step.time" class="msk-timeline__time">{{ step.time }}</span>
        </div>
        <p class="msk-timeline__desc">{{ step.description }}</p>
      </div>
    </li>
  </ol>
</template>

<style scoped lang="scss">
.msk-timeline {
  list-style: none;
  margin: 0;
  padding: 0;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    left: 19px;
    top: 12px;
    bottom: 12px;
    width: 2px;
    background: linear-gradient(180deg, var(--msk-or), var(--msk-terra));
    opacity: 0.35;
  }

  &__item {
    position: relative;
    display: flex;
    gap: 18px;
    padding-bottom: 26px;

    &:last-child {
      padding-bottom: 0;
    }
  }

  &__dot {
    flex-shrink: 0;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--msk-bg-2);
    border: 1.5px solid var(--msk-or);
    color: var(--msk-or);
    font-family: var(--msk-font-title);
    font-weight: 700;
    font-size: 15px;
    z-index: 1;
  }

  &__content {
    padding-top: 4px;
  }

  &__head {
    display: flex;
    align-items: baseline;
    gap: 12px;
    flex-wrap: wrap;
  }

  &__title {
    margin: 0;
    font-size: 16.5px;
    font-weight: 700;
  }

  &__time {
    font-size: 12.5px;
    color: var(--msk-or);
    font-weight: 600;
  }

  &__desc {
    margin: 6px 0 0;
    color: var(--msk-text-2);
    font-size: 14.5px;
  }
}
</style>
