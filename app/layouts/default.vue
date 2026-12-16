<template>
  <div class="app-shell">
    <AppNavbar />
    <main class="app-shell__main">
      <slot />
    </main>
    <AppFooter />
    <CartDrawer />
  </div>
</template>

<style scoped lang="scss">
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;

  &__main {
    flex: 1;
  }
}
</style>
