<script setup lang="ts">
export interface TabItem {
  value: string
  label: string
}

interface Props {
  tabs: TabItem[]
  modelValue: string
}
const props = defineProps<Props>()
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<template>
  <div class="msk-tabs" role="tablist">
    <button
      v-for="tab in props.tabs"
      :key="tab.value"
      type="button"
      role="tab"
      class="msk-tabs__tab"
      :class="{ 'msk-tabs__tab--active': tab.value === props.modelValue }"
      :aria-selected="tab.value === props.modelValue"
      @click="emit('update:modelValue', tab.value)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>

<style scoped lang="scss">
.msk-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 6px;
  border-radius: 999px;
  background: var(--msk-bg-2);
  border: 1px solid var(--msk-line-soft);
  width: fit-content;
  max-width: 100%;

  &__tab {
    padding: 10px 22px;
    border-radius: 999px;
    border: none;
    background: transparent;
    color: var(--msk-text-2);
    font-family: var(--msk-font-title);
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all var(--msk-t);

    &:hover {
      color: var(--msk-or);
    }

    &--active {
      background: var(--msk-or);
      color: var(--msk-text-on-or);
      box-shadow: var(--msk-shadow-or);
    }
  }
}
</style>
