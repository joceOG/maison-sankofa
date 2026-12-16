import { products, type SankofaProduct } from '~/data/produits'

export interface CartLine {
  product: SankofaProduct
  qty: number
}

export function useCart() {
  const lines = useState<{ id: string; qty: number }[]>('cart-lines', () => [])

  const detailed = computed<CartLine[]>(() =>
    lines.value
      .map((line) => ({
        product: products.find((p) => p.id === line.id)!,
        qty: line.qty,
      }))
      .filter((line) => line.product),
  )

  const count = computed(() => lines.value.reduce((sum, l) => sum + l.qty, 0))

  const total = computed(() => detailed.value.reduce((sum, l) => sum + l.product.price * l.qty, 0))

  const add = (id: string) => {
    const line = lines.value.find((l) => l.id === id)
    if (line) line.qty += 1
    else lines.value.push({ id, qty: 1 })
  }

  const setQty = (id: string, qty: number) => {
    if (qty <= 0) remove(id)
    else {
      const line = lines.value.find((l) => l.id === id)
      if (line) line.qty = Math.min(qty, 20)
    }
  }

  const remove = (id: string) => {
    lines.value = lines.value.filter((l) => l.id !== id)
  }

  const clear = () => (lines.value = [])

  const isOpen = useState<boolean>('cart-open', () => false)
  const open = () => (isOpen.value = true)
  const close = () => (isOpen.value = false)

  return { lines, detailed, count, total, add, setQty, remove, clear, isOpen, open, close }
}
