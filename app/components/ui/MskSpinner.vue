<template>
  <span class="msk-spinner" role="status" aria-label="Chargement" />
</template>

<style scoped lang="scss">
.msk-spinner {
  display: inline-block;
  width: 28px;
  height: 28px;
  border: 3px solid var(--msk-line);
  border-top-color: var(--msk-or);
  border-radius: 50%;
  animation: msk-rotate 0.8s linear infinite;
}

@keyframes msk-rotate {
  to {
    transform: rotate(360deg);
  }
}
</style>
