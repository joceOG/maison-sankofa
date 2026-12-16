<script setup lang="ts">
import { formatFcfa } from '~/data/produits'

const config = useRuntimeConfig()
const cart = useCart()

const orderMessage = computed(() => {
  const lines = cart.detailed.value
    .map((l) => `• ${l.qty}× ${l.product.name} — ${formatFcfa(l.product.price * l.qty)}`)
    .join('\n')
  return encodeURIComponent(
    `Bonjour Maison Sankofa, je souhaite commander :\n${lines}\n\nTotal : ${formatFcfa(cart.total.value)}\nMerci de me confirmer la disponibilité et le mode de livraison.`,
  )
})

const whatsappOrder = computed(
  () => `https://wa.me/${String(config.public.phoneLink).replace('+', '')}?text=${orderMessage.value}`,
)
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="cart.isOpen.value" class="cart-scrim" @click.self="cart.close()">
        <aside class="cart-drawer" role="dialog" aria-label="Panier">
          <header class="cart-drawer__head">
            <h3>Panier <span class="text-or">({{ cart.count.value }})</span></h3>
            <button type="button" class="cart-drawer__close" aria-label="Fermer le panier" @click="cart.close()">×</button>
          </header>

          <div v-if="cart.detailed.value.length" class="cart-drawer__body">
            <div v-for="line in cart.detailed.value" :key="line.product.id" class="cart-line">
              <img :src="line.product.image" :alt="line.product.name" />
              <div class="cart-line__info">
                <strong>{{ line.product.name }}</strong>
                <small>{{ formatFcfa(line.product.price) }}</small>
                <div class="cart-line__qty">
                  <button type="button" aria-label="Retirer un" @click="cart.setQty(line.product.id, line.qty - 1)">−</button>
                  <span>{{ line.qty }}</span>
                  <button type="button" aria-label="Ajouter un" @click="cart.setQty(line.product.id, line.qty + 1)">+</button>
                </div>
              </div>
              <div class="cart-line__right">
                <strong>{{ formatFcfa(line.product.price * line.qty) }}</strong>
                <button type="button" class="cart-line__remove" aria-label="Retirer l'article" @click="cart.remove(line.product.id)">🗑</button>
              </div>
            </div>
          </div>

          <div v-else class="cart-drawer__empty">
            <span aria-hidden="true">🧺</span>
            <p>Votre panier est vide — laissez-vous tenter par nos objets d'art !</p>
            <MskButton to="/articles" variant="outline" @click="cart.close()">Voir la boutique</MskButton>
          </div>

          <footer v-if="cart.detailed.value.length" class="cart-drawer__foot">
            <div class="cart-drawer__total">
              <span>Total</span>
              <strong>{{ formatFcfa(cart.total.value) }}</strong>
            </div>
            <MskButton :href="whatsappOrder" block size="lg">Commander sur WhatsApp</MskButton>
            <MskButton variant="ghost" block @click="cart.clear(); cart.close()">Vider le panier</MskButton>
            <p class="cart-drawer__note">
              Commande confirmée par téléphone/WhatsApp — paiement et livraison convenus ensemble.
            </p>
          </footer>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped lang="scss">
.cart-scrim {
  position: fixed;
  inset: 0;
  z-index: 210;
  background: rgba(10, 8, 4, 0.6);
  backdrop-filter: blur(4px);
}

.cart-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(430px, 100vw);
  display: flex;
  flex-direction: column;
  background: var(--msk-bg-2);
  border-left: 1px solid var(--msk-line);
  box-shadow: var(--msk-shadow);

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18px 22px;
    border-bottom: 1px solid var(--msk-line-soft);

    h3 {
      margin: 0;
      font-size: 20px;
    }
  }

  &__close {
    border: none;
    background: var(--msk-bg-3);
    color: var(--msk-text-2);
    width: 34px;
    height: 34px;
    border-radius: 50%;
    font-size: 20px;
    cursor: pointer;
    transition: all var(--msk-t);

    &:hover {
      background: var(--msk-or);
      color: var(--msk-text-on-or);
    }
  }

  &__body {
    flex: 1;
    overflow-y: auto;
    padding: 18px 22px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  &__empty {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;
    padding: 30px;
    text-align: center;

    span {
      font-size: 40px;
    }

    p {
      color: var(--msk-text-2);
    }
  }

  &__foot {
    padding: 18px 22px 22px;
    border-top: 1px solid var(--msk-line-soft);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  &__total {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    font-size: 16px;
    margin-bottom: 6px;

    strong {
      font-family: var(--msk-font-title);
      font-size: 22px;
      color: var(--msk-or);
    }
  }

  &__note {
    margin: 4px 0 0;
    font-size: 12.5px;
    color: var(--msk-text-3);
  }
}

.cart-line {
  display: grid;
  grid-template-columns: 64px 1fr auto;
  gap: 14px;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px dashed var(--msk-line-soft);

  &:last-child {
    border-bottom: none;
  }

  img {
    width: 64px;
    height: 64px;
    border-radius: var(--msk-r-sm);
    border: 1px solid var(--msk-line-soft);
    object-fit: cover;
  }

  &__info {
    display: flex;
    flex-direction: column;
    gap: 4px;

    strong {
      font-size: 14.5px;
      line-height: 1.3;
    }

    small {
      color: var(--msk-text-3);
      font-size: 12.5px;
    }
  }

  &__qty {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    margin-top: 6px;

    button {
      width: 26px;
      height: 26px;
      border-radius: 50%;
      border: 1px solid var(--msk-line);
      background: var(--msk-bg-3);
      color: var(--msk-or);
      font-size: 15px;
      cursor: pointer;
      line-height: 1;

      &:hover {
        border-color: var(--msk-or);
      }
    }

    span {
      font-family: var(--msk-font-title);
      font-weight: 700;
      min-width: 16px;
      text-align: center;
    }
  }

  &__right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 8px;

    strong {
      font-size: 14.5px;
      color: var(--msk-or);
    }
  }

  &__remove {
    border: none;
    background: none;
    cursor: pointer;
    font-size: 15px;
    opacity: 0.6;
    transition: opacity var(--msk-t);

    &:hover {
      opacity: 1;
    }
  }
}

.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.22s ease;
}
.drawer-enter-active .cart-drawer,
.drawer-leave-active .cart-drawer {
  transition: transform 0.26s ease;
}
.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}
.drawer-enter-from .cart-drawer,
.drawer-leave-to .cart-drawer {
  transform: translateX(100%);
}
</style>
