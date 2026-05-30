"use client"

import { ShoppingBag } from "lucide-react"
import { useCart } from "./cart-provider"
import { CartDrawer } from "./cart-drawer"

export function CartButton() {
  const { count, setOpen } = useCart()
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="relative rounded-full p-2 text-muted-foreground transition-colors hover:text-foreground"
        aria-label="Открыть корзину"
      >
        <ShoppingBag className="h-5 w-5" />
        {count > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
            {count}
          </span>
        )}
      </button>
      <CartDrawer />
    </>
  )
}
