<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  to?: string
  href?: string
  type?: 'button' | 'submit' | 'reset'
  block?: boolean
  loading?: boolean
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
})

const tag = computed(() => (props.to ? 'nuxt-link' : props.href ? 'a' : 'button'))
</script>

<template>
  <component
    :is="tag"
    class="msk-btn"
    :class="[`msk-btn--${variant}`, `msk-btn--${size}`, { 'msk-btn--block': block, 'msk-btn--loading': loading }]"
    :href="href"
    :to="to"
    :type="tag === 'button' ? type : undefined"
    :disabled="disabled || loading || undefined"
  >
    <span v-if="loading" class="msk-btn__spinner" aria-hidden="true" />
    <span class="msk-btn__label"><slot /></span>
  </component>
</template>

<style scoped lang="scss">
.msk-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid transparent;
  border-radius: 999px;
  font-family: var(--msk-font-title);
  font-weight: 600;
  letter-spacing: 0.02em;
  cursor: pointer;
  transition: transform var(--msk-t), box-shadow var(--msk-t), background var(--msk-t), color var(--msk-t), border-color var(--msk-t);
  text-align: center;

  &:active:not(:disabled) {
    transform: translateY(1px) scale(0.99);
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  // --- Tailles ---
  &--sm {
    padding: 8px 16px;
    font-size: 13px;
  }
  &--md {
    padding: 12px 24px;
    font-size: 15px;
  }
  &--lg {
    padding: 16px 32px;
    font-size: 16px;
  }

  &--block {
    display: flex;
    width: 100%;
  }

  // --- Variantes ---
  &--primary {
    background: linear-gradient(135deg, var(--msk-or-l), var(--msk-or) 55%, var(--msk-or-d));
    color: var(--msk-text-on-or);
    box-shadow: var(--msk-shadow-or);

    &:hover:not(:disabled) {
      box-shadow: 0 12px 34px rgba(212, 160, 23, 0.38);
      filter: brightness(1.05);
    }
  }

  &--outline {
    background: transparent;
    border-color: var(--msk-or);
    color: var(--msk-or);

    &:hover:not(:disabled) {
      background: var(--msk-or-soft);
    }
  }

  &--ghost {
    background: transparent;
    color: var(--msk-text-2);

    &:hover:not(:disabled) {
      color: var(--msk-or);
      background: var(--msk-or-soft);
    }
  }

  &--danger {
    background: var(--msk-danger);
    color: #fff;

    &:hover:not(:disabled) {
      filter: brightness(1.08);
    }
  }

  &__spinner {
    width: 14px;
    height: 14px;
    border: 2px solid currentColor;
    border-top-color: transparent;
    border-radius: 50%;
    animation: msk-spin 0.7s linear infinite;
  }
}

@keyframes msk-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
