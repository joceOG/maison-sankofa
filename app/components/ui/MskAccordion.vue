<script setup lang="ts">
export interface AccordionItem {
  title: string
  content: string
}

const props = defineProps<{ items: AccordionItem[] }>()

const openIndex = ref<number | null>(0)

const toggle = (i: number) => {
  openIndex.value = openIndex.value === i ? null : i
}
</script>

<template>
  <div class="msk-accordion">
    <div
      v-for="(item, i) in props.items"
      :key="i"
      class="msk-accordion__item"
      :class="{ 'msk-accordion__item--open': openIndex === i }"
    >
      <button type="button" class="msk-accordion__head" @click="toggle(i)">
        <span>{{ item.title }}</span>
        <span class="msk-accordion__chevron" aria-hidden="true">▾</span>
      </button>
      <div v-show="openIndex === i" class="msk-accordion__body">
        <p>{{ item.content }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.msk-accordion {
  display: flex;
  flex-direction: column;
  gap: 10px;

  &__item {
    border: 1px solid var(--msk-line-soft);
    border-radius: var(--msk-r);
    background: var(--msk-bg-2);
    overflow: hidden;
    transition: border-color var(--msk-t);

    &--open {
      border-color: var(--msk-or);
    }
  }

  &__head {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    padding: 16px 20px;
    background: none;
    border: none;
    color: var(--msk-text);
    font-family: var(--msk-font-title);
    font-size: 15.5px;
    font-weight: 600;
    text-align: left;
    cursor: pointer;
  }

  &__chevron {
    color: var(--msk-or);
    transition: transform var(--msk-t);

    .msk-accordion__item--open & {
      transform: rotate(180deg);
    }
  }

  &__body {
    padding: 0 20px 16px;

    p {
      margin: 0;
      color: var(--msk-text-2);
      font-size: 14.5px;
    }
  }
}
</style>
