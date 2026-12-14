<script setup lang="ts">
interface Props {
  modelValue?: string
  label?: string
  options: Array<{ value: string; label: string }>
  placeholder?: string
  required?: boolean
  error?: string
}
withDefaults(defineProps<Props>(), {})

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
const id = `msk-select-${Math.random().toString(36).slice(2, 9)}`
</script>

<template>
  <div class="msk-field">
    <label v-if="label" :for="id" class="msk-field__label">
      {{ label }} <span v-if="required" class="msk-field__req" aria-hidden="true">*</span>
    </label>
    <div class="msk-select__wrap">
      <select
        :id="id"
        class="msk-field__control msk-select"
        :value="modelValue"
        :required="required"
        @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
      >
        <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
        <option v-for="opt in options" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
      </select>
      <span class="msk-select__chevron" aria-hidden="true">▾</span>
    </div>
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

  &__error {
    margin: 0;
    font-size: 12.5px;
    color: var(--msk-danger);
  }
}

.msk-select__wrap {
  position: relative;
}

.msk-select {
  appearance: none;
  width: 100%;
  padding: 12px 40px 12px 16px;
  border-radius: var(--msk-r-sm);
  border: 1px solid var(--msk-line);
  background: var(--msk-bg);
  color: var(--msk-text);
  font-family: var(--msk-font-body);
  font-size: 15px;
  cursor: pointer;
  transition: border-color var(--msk-t), box-shadow var(--msk-t);

  &:focus {
    outline: none;
    border-color: var(--msk-or);
    box-shadow: 0 0 0 3px var(--msk-or-soft);
  }

  option {
    background: var(--msk-bg-2);
    color: var(--msk-text);
  }
}

.msk-select__chevron {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--msk-or);
  pointer-events: none;
  font-size: 14px;
}
</style>
