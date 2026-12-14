<script setup lang="ts">
interface Props {
  value: string
  label: string
  suffix?: string
}
withDefaults(defineProps<Props>(), { suffix: '' })
</script>

<template>
  <div class="msk-stat">
    <div class="msk-stat__value">
      {{ value }}<span v-if="suffix" class="msk-stat__suffix">{{ suffix }}</span>
    </div>
    <div class="msk-stat__label">{{ label }}</div>
  </div>
</template>

<style scoped lang="scss">
.msk-stat {
  text-align: center;
  padding: 22px 16px;

  &__value {
    font-family: var(--msk-font-title);
    font-size: clamp(30px, 4vw, 44px);
    font-weight: 800;
    background: linear-gradient(135deg, var(--msk-or-l), var(--msk-or) 60%, var(--msk-terra));
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    line-height: 1.1;
  }

  &__suffix {
    font-size: 0.65em;
  }

  &__label {
    margin-top: 6px;
    font-size: 13.5px;
    color: var(--msk-text-2);
    letter-spacing: 0.04em;
  }
}
</style>
