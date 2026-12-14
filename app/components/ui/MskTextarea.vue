<script setup lang="ts">
interface Props {
  modelValue?: string
  label?: string
  placeholder?: string
  rows?: number
  required?: boolean
  error?: string
}
withDefaults(defineProps<Props>(), { rows: 4 })

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
const id = `msk-textarea-${Math.random().toString(36).slice(2, 9)}`
</script>

<template>
  <div class="msk-field">
    <label v-if="label" :for="id" class="msk-field__label">
      {{ label }} <span v-if="required" class="msk-field__req" aria-hidden="true">*</span>
    </label>
    <textarea
      :id="id"
      class="msk-field__control"
      :class="{ 'msk-field__control--error': !!error }"
      :value="modelValue"
      :placeholder="placeholder"
      :rows="rows"
      :required="required"
      @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
    />
    <p v-if="error" class="msk-field__error">{{ error }}</p>
  </div>
</template>

<style scoped lang="scss">
.msk-field {
  display: flex;
  flex-direction: column;
  gap: 7px;

  &__label {
    font-family: var(--msk-font-title);
    font-size: 13.5px;
    font-weight: 600;
    color: var(--msk-text-2);
  }

  &__req { color: var(--msk-or); }

  &__control {
    width: 100%;
    padding: 12px 16px;
    border-radius: var(--msk-r-sm);
    border: 1px solid var(--msk-line);
    background: var(--msk-bg);
    color: var(--msk-text);
    font-family: var(--msk-font-body);
    font-size: 15px;
    resize: vertical;
    transition: border-color var(--msk-t), box-shadow var(--msk-t);

    &::placeholder { color: var(--msk-text-3); }

    &:focus {
      outline: none;
      border-color: var(--msk-or);
      box-shadow: 0 0 0 3px var(--msk-or-soft);
    }

    &--error { border-color: var(--msk-danger); }
  }

  &__error {
    margin: 0;
    font-size: 12.5px;
    color: var(--msk-danger);
  }
}
</style>
