<script setup lang="ts">
interface Props {
  tone?: 'or' | 'green' | 'red' | 'blue' | 'neutral'
}

withDefaults(defineProps<Props>(), { tone: 'or' })
</script>

<template>
  <span class="msk-badge" :class="`msk-badge--${tone}`"><slot /></span>
</template>

<style scoped lang="scss">
.msk-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 999px;
  font-family: var(--msk-font-title);
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  border: 1px solid transparent;

  &--or {
    background: var(--msk-or-soft);
    color: var(--msk-or);
    border-color: rgba(212, 160, 23, 0.35);
  }
  &--green {
    background: rgba(111, 191, 115, 0.14);
    color: var(--msk-success);
    border-color: rgba(111, 191, 115, 0.3);
  }
  &--red {
    background: rgba(224, 100, 85, 0.14);
    color: var(--msk-danger);
    border-color: rgba(224, 100, 85, 0.3);
  }
  &--blue {
    background: rgba(111, 168, 208, 0.14);
    color: var(--msk-info);
    border-color: rgba(111, 168, 208, 0.3);
  }
  &--neutral {
    background: var(--msk-bg-3);
    color: var(--msk-text-2);
    border-color: var(--msk-line-soft);
  }
}
</style>
