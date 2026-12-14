<script setup lang="ts">
interface Props {
  active?: boolean
  clickable?: boolean
}
withDefaults(defineProps<Props>(), { active: false, clickable: false })

const emit = defineEmits<{ click: [event: MouseEvent] }>()
</script>

<template>
  <component
    :is="clickable ? 'button' : 'span'"
    class="msk-tag"
    :class="{ 'msk-tag--active': active, 'msk-tag--clickable': clickable }"
    :type="clickable ? 'button' : undefined"
    @click="clickable ? emit('click', $event) : undefined"
  >
    <slot />
  </component>
</template>

<style scoped lang="scss">
.msk-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 999px;
  background: var(--msk-bg-3);
  border: 1px solid var(--msk-line-soft);
  color: var(--msk-text-2);
  font-size: 13px;
  font-weight: 500;
  transition: all var(--msk-t);

  &--active {
    background: var(--msk-or);
    border-color: var(--msk-or);
    color: var(--msk-text-on-or);
    font-weight: 600;
  }

  &--clickable {
    cursor: pointer;

    &:hover {
      border-color: var(--msk-or);
      color: var(--msk-or);
    }
  }
}
</style>
