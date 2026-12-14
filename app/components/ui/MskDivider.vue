<script setup lang="ts">
interface Props {
  ornament?: boolean
  label?: string
}
withDefaults(defineProps<Props>(), { ornament: false, label: '' })
</script>

<template>
  <div class="msk-divider" role="separator">
    <span class="msk-divider__line" />
    <template v-if="ornament || label">
      <span v-if="label" class="msk-divider__label">{{ label }}</span>
      <span v-else class="msk-divider__ornament" aria-hidden="true">✦</span>
      <span class="msk-divider__line" />
    </template>
  </div>
</template>

<style scoped lang="scss">
.msk-divider {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;

  &__line {
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--msk-line), transparent);
  }

  &__ornament {
    color: var(--msk-or);
    font-size: 13px;
  }

  &__label {
    font-family: var(--msk-font-title);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--msk-or);
  }
}
</style>
