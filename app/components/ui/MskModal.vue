<script setup lang="ts">
interface Props {
  open: boolean
  title?: string
}
const props = defineProps<Props>()
const emit = defineEmits<{ close: [] }>()

const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape') emit('close')
}

watch(
  () => props.open,
  (open) => {
    if (import.meta.client) {
      document.body.style.overflow = open ? 'hidden' : ''
    }
  },
)

onUnmounted(() => {
  if (import.meta.client) document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="msk-modal">
      <div v-if="open" class="msk-modal" @keydown="onKey" @click.self="emit('close')">
        <div class="msk-modal__panel" role="dialog" aria-modal="true" :aria-label="title">
          <header class="msk-modal__head">
            <h3 class="msk-modal__title">{{ title }}</h3>
            <button type="button" class="msk-modal__close" aria-label="Fermer" @click="emit('close')">×</button>
          </header>
          <div class="msk-modal__body"><slot /></div>
          <footer v-if="$slots.footer" class="msk-modal__footer"><slot name="footer" /></footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped lang="scss">
.msk-modal {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(10, 8, 4, 0.72);
  backdrop-filter: blur(6px);

  &__panel {
    width: 100%;
    max-width: 560px;
    max-height: 85vh;
    display: flex;
    flex-direction: column;
    background: var(--msk-bg-2);
    border: 1px solid var(--msk-line);
    border-radius: var(--msk-r-lg);
    box-shadow: var(--msk-shadow);
    overflow: hidden;
  }

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18px 22px;
    border-bottom: 1px solid var(--msk-line-soft);
  }

  &__title {
    margin: 0;
    font-size: 20px;
    font-weight: 700;
  }

  &__close {
    border: none;
    background: var(--msk-bg-3);
    color: var(--msk-text-2);
    width: 34px;
    height: 34px;
    border-radius: 50%;
    font-size: 20px;
    line-height: 1;
    cursor: pointer;
    transition: all var(--msk-t);

    &:hover {
      background: var(--msk-or);
      color: var(--msk-text-on-or);
    }
  }

  &__body {
    padding: 22px;
    overflow-y: auto;
  }

  &__footer {
    padding: 16px 22px;
    border-top: 1px solid var(--msk-line-soft);
  }

  &-enter-active,
  &-leave-active {
    transition: opacity 0.2s ease;
  }
  &-enter-from,
  &-leave-to {
    opacity: 0;
  }
}
</style>
