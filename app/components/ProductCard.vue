<script setup lang="ts">
import { formatFcfa, type SankofaProduct } from '~/data/produits'

const props = defineProps<{ product: SankofaProduct }>()

const cart = useCart()

const badgeTone = { Nouveau: 'green', Populaire: 'or', 'Édition limitée': 'blue' } as const
</script>

<template>
  <MskCard variant="elevated" hoverable class="product-card">
    <div class="product-card__media">
      <img :src="props.product.image" :alt="props.product.name" loading="lazy" />
      <MskBadge
        v-if="props.product.badge"
        :tone="badgeTone[props.product.badge]"
        class="product-card__badge"
      >
        {{ props.product.badge }}
      </MskBadge>
      <MskBadge v-if="!props.product.stock" tone="red" class="product-card__badge">
        Épuisé
      </MskBadge>
    </div>

    <div class="product-card__body">
      <MskBadge tone="neutral">{{ props.product.category }}</MskBadge>
      <h3 class="product-card__name">{{ props.product.name }}</h3>
      <p class="product-card__desc">{{ props.product.description }}</p>

      <div class="product-card__foot">
        <div class="product-card__price">
          <strong>{{ formatFcfa(props.product.price) }}</strong>
          <s v-if="props.product.oldPrice">{{ formatFcfa(props.product.oldPrice) }}</s>
        </div>
        <MskButton
          size="sm"
          :disabled="!props.product.stock"
          @click="cart.add(props.product.id); cart.open()"
        >
          {{ props.product.stock ? '+ Panier' : 'Épuisé' }}
        </MskButton>
      </div>
    </div>
  </MskCard>
</template>

<style scoped lang="scss">
.product-card {
  display: flex;
  flex-direction: column;

  :deep(.msk-card__body) {
    padding: 0 18px 20px;
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  &__media {
    position: relative;
    margin: -1px;
    margin-bottom: 14px;
    overflow: hidden;
    border-radius: var(--msk-r-lg) var(--msk-r-lg) 0 0;

    img {
      width: 100%;
      aspect-ratio: 1;
      object-fit: cover;
      transition: transform 0.5s ease;
    }

    &:hover img {
      transform: scale(1.05);
    }
  }

  &__badge {
    position: absolute;
    top: 12px;
    left: 12px;
    background: color-mix(in srgb, var(--msk-bg) 75%, transparent);
    backdrop-filter: blur(6px);
  }

  &__name {
    font-size: 18px;
    margin: 10px 0 6px;
  }

  &__desc {
    font-size: 13.5px;
    color: var(--msk-text-2);
    margin-bottom: 16px;
    flex: 1;
  }

  &__foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }

  &__price {
    display: flex;
    flex-direction: column;

    strong {
      font-family: var(--msk-font-title);
      font-size: 18px;
      color: var(--msk-or);
    }

    s {
      font-size: 12.5px;
      color: var(--msk-text-3);
    }
  }
}
</style>
