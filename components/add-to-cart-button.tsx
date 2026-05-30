"use client"

import { useState } from "react"
import { Minus, Plus, ShoppingBag } from "lucide-react"
import { toast } from "sonner"
import { useCart } from "@/components/cart/cart-provider"
import type { Product } from "@/lib/types"

export function AddToCartButton({ product }: { product: Product }) {
  const { add } = useCart()
  const [qty, setQty] = useState(1)

  return (
    <div className="flex flex-1 items-stretch gap-3">
      <div className="inline-flex items-center rounded-full border border-border bg-card">
        <button
          type="button"
          onClick={() => setQty((v) => Math.max(1, v - 1))}
          className="flex h-12 w-11 items-center justify-center text-muted-foreground hover:text-foreground"
          aria-label="Убавить"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="w-8 text-center font-mono text-sm font-medium">{qty}</span>
        <button
          type="button"
          onClick={() => setQty((v) => v + 1)}
          className="flex h-12 w-11 items-center justify-center text-muted-foreground hover:text-foreground"
          aria-label="Добавить"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
      <button
        type="button"
        onClick={() => {
          add(product, qty)
          toast.success(`${product.name} добавлен в корзину`, {
            description: `Количество: ${qty}`,
          })
        }}
        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
      >
        <ShoppingBag className="h-4 w-4" />В корзину
      </button>
    </div>
  )
}
