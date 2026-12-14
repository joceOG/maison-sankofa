<script setup lang="ts">
interface Props {
  tone?: 'info' | 'success' | 'danger' | 'or'
}
withDefaults(defineProps<Props>(), { tone: 'or' })
</script>

<template>
  <div class="msk-alert" :class="`msk-alert--${tone}`" role="alert">
    <span class="msk-alert__icon" aria-hidden="true">◆</span>
    <div class="msk-alert__content"><slot /></div>
  </div>
</template>

<style scoped lang="scss">
.msk-alert {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding: 14px 18px;
  border-radius: var(--msk-r);
  border: 1px solid;
  font-size: 14.5px;

  &__icon {
    font-size: 10px;
    margin-top: 5px;
  }

  &--or {
    background: var(--msk-or-soft);
    border-color: rgba(212, 160, 23, 0.3);
    color: var(--msk-text-2);
    .msk-alert__icon { color: var(--msk-or); }
  }
  &--info {
    background: rgba(111, 168, 208, 0.12);
    border-color: rgba(111, 168, 208, 0.3);
    color: var(--msk-text-2);
    .msk-alert__icon { color: var(--msk-info); }
  }
  &--success {
    background: rgba(111, 191, 115, 0.12);
    border-color: rgba(111, 191, 115, 0.3);
    color: var(--msk-text-2);
    .msk-alert__icon { color: var(--msk-success); }
  }
  &--danger {
    background: rgba(224, 100, 85, 0.12);
    border-color: rgba(224, 100, 85, 0.3);
    color: var(--msk-text-2);
    .msk-alert__icon { color: var(--msk-danger); }
  }
}
</style>
