<script setup lang="ts">
interface Props {
  variant?: 'flat' | 'elevated' | 'gold-border' | 'pattern'
  hoverable?: boolean
}

withDefaults(defineProps<Props>(), { variant: 'flat' })
</script>

<template>
  <div class="msk-card" :class="[`msk-card--${variant}`, { 'msk-card--hoverable': hoverable }]">
    <div v-if="$slots.header" class="msk-card__header"><slot name="header" /></div>
    <div class="msk-card__body"><slot /></div>
    <div v-if="$slots.footer" class="msk-card__footer"><slot name="footer" /></div>
  </div>
</template>

<style scoped lang="scss">
.msk-card {
  position: relative;
  overflow: hidden;
  border-radius: var(--msk-r-lg);
  background: var(--msk-bg-2);
  border: 1px solid var(--msk-line-soft);
  transition: transform var(--msk-t), box-shadow var(--msk-t), border-color var(--msk-t);

  &--elevated {
    box-shadow: var(--msk-shadow);
  }

  &--gold-border {
    border-color: var(--msk-or);
    box-shadow: var(--msk-shadow-or);
  }

  &--pattern::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(45deg, var(--msk-or-soft) 25%, transparent 25%, transparent 75%, var(--msk-or-soft) 75%),
      linear-gradient(45deg, var(--msk-or-soft) 25%, transparent 25%, transparent 75%, var(--msk-or-soft) 75%);
    background-size: 48px 48px;
    background-position: 0 0, 24px 24px;
    opacity: 0.4;
    pointer-events: none;
  }

  &--hoverable:hover {
    transform: translateY(-4px);
    border-color: var(--msk-or);
    box-shadow: var(--msk-shadow-or);
  }

  &__header {
    padding: 20px 22px 0;
  }

  &__body {
    padding: 20px 22px;
  }

  &__footer {
    padding: 0 22px 20px;
  }
}
</style>
