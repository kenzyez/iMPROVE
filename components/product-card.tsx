"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { Product } from "@/lib/types"
import { formatPrice } from "@/lib/format"
import { categoryLabel } from "@/lib/types"

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card/60 backdrop-blur transition-all hover:border-primary/40 hover:bg-card"
    >
      {/* Badge */}
      <div className="absolute left-4 top-4 z-10 flex gap-2">
        {product.is_new && (
          <span className="rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
            Новинка
          </span>
        )}
        {product.old_price && (
          <span className="rounded-full border border-border bg-background/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-foreground">
            Sale
          </span>
        )}
      </div>

      {/* Arrow */}
      <div className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-background/70 text-muted-foreground opacity-0 transition-all group-hover:opacity-100 group-hover:text-primary">
        <ArrowUpRight className="h-4 w-4" />
      </div>

      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-secondary/30">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        <Image
          src={product.image_url || "/placeholder.svg"}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            {categoryLabel(product.category)}
          </p>
          <h3 className="mt-2 text-base font-semibold leading-tight text-foreground">
            {product.name}
          </h3>
          {product.short_description && (
            <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">
              {product.short_description}
            </p>
          )}
        </div>
        <div className="flex items-baseline gap-2">
          <span className="font-mono text-lg font-semibold">{formatPrice(product.price)}</span>
          {product.old_price && (
            <span className="font-mono text-sm text-muted-foreground line-through">
              {formatPrice(product.old_price)}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
