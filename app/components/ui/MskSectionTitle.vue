<script setup lang="ts">
interface Props {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}
withDefaults(defineProps<Props>(), { align: 'center', eyebrow: '', subtitle: '' })
</script>

<template>
  <header class="msk-section-title" :class="`msk-section-title--${align}`">
    <span v-if="eyebrow" class="eyebrow">{{ eyebrow }}</span>
    <h2 class="msk-section-title__heading">
      <slot>{{ title }}</slot>
    </h2>
    <p v-if="subtitle" class="msk-section-title__subtitle">{{ subtitle }}</p>
  </header>
</template>

<style scoped lang="scss">
.msk-section-title {
  margin-bottom: 40px;

  &--center {
    text-align: center;
    .eyebrow { justify-content: center; }
  }

  &--left {
    text-align: left;
  }

  &__heading {
    font-size: clamp(28px, 4vw, 42px);
    font-weight: 800;
    margin: 14px 0 10px;
  }

  &__subtitle {
    max-width: 640px;
    color: var(--msk-text-2);
    font-size: 16.5px;
    margin: 0 auto;

    .msk-section-title--left & {
      margin: 0;
    }
  }
}
</style>
