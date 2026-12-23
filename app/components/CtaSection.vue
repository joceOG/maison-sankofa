<script setup lang="ts">
const config = useRuntimeConfig()
</script>

<template>
  <section class="cta section">
    <div class="container">
      <MskCard variant="gold-border" class="cta__card">
        <div class="cta__content">
          <span class="eyebrow">Rejoignez le voyage</span>
          <h2 class="cta__title">Venez vivre la culture ivoirienne<br />de l'intérieur</h2>
          <p class="cta__text">
            Que vous soyez une famille, un groupe d'amis, une école ou une entreprise : la Maison
            Sankofa vous accueille pour des moments de lecture, de parole et de transmission.
          </p>
          <div class="cta__actions">
            <MskButton :href="`tel:${config.public.phoneLink}`" size="lg">✆ Appeler le {{ config.public.phone }}</MskButton>
            <MskButton :href="config.public.instagram" target="_blank" variant="outline" size="lg">
              Nous suivre sur Instagram
            </MskButton>
          </div>
          <p class="cta__note">166 Logements (Cité des Arts), Bât. F — près de l'INSAAC, Cocody · Entrée libre nos dimanches culturels</p>
        </div>
      </MskCard>
    </div>
  </section>
</template>

<style scoped lang="scss">
.cta {
  padding: 60px 0 30px;

  &__card {
    background:
      radial-gradient(ellipse at 90% 0%, rgba(181, 84, 28, 0.25), transparent 55%),
      radial-gradient(ellipse at 0% 100%, rgba(212, 160, 23, 0.2), transparent 55%),
      var(--msk-bg-2);
  }

  &__content {
    text-align: center;
    padding: 40px 24px;

    .eyebrow {
      justify-content: center;
    }
  }

  &__title {
    font-size: clamp(26px, 3.6vw, 40px);
    margin: 16px auto 14px;
  }

  &__text {
    max-width: 620px;
    margin: 0 auto 28px;
    color: var(--msk-text-2);
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 14px;
  }

  &__note {
    margin: 24px auto 0;
    font-size: 13px;
    color: var(--msk-text-3);
  }
}
</style>
