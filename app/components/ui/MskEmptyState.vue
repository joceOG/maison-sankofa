<script setup lang="ts">
interface Props {
  icon?: string
  title: string
  description?: string
}
withDefaults(defineProps<Props>(), { icon: '✶' })
</script>

<template>
  <div class="msk-empty">
    <span class="msk-empty__icon" aria-hidden="true">{{ icon }}</span>
    <h3 class="msk-empty__title">{{ title }}</h3>
    <p v-if="description" class="msk-empty__desc">{{ description }}</p>
    <div v-if="$slots.default" class="msk-empty__action"><slot /></div>
  </div>
</template>

<style scoped lang="scss">
.msk-empty {
  text-align: center;
  padding: 60px 24px;
  border: 1px dashed var(--msk-line);
  border-radius: var(--msk-r-lg);
  background: var(--msk-bg-2);

  &__icon {
    font-size: 30px;
    color: var(--msk-or);
    display: block;
    margin-bottom: 12px;
  }

  &__title {
    margin: 0 0 6px;
    font-size: 20px;
  }

  &__desc {
    color: var(--msk-text-2);
    margin: 0 auto;
    max-width: 420px;
  }

  &__action {
    margin-top: 20px;
  }
}
</style>
