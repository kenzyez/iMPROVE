"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, Search, X } from "lucide-react"
import { CartButton } from "@/components/cart/cart-button"
import { UserMenu } from "@/components/user-menu"
import { CATEGORIES } from "@/lib/types"
import { cn } from "@/lib/utils"

const NAV = [
  { href: "/products", label: "Продукты" },
  { href: "/products?category=mice", label: "Мыши" },
  { href: "/products?category=keyboards", label: "Клавиатуры" },
  { href: "/products?category=headsets", label: "Наушники" },
  { href: "/support", label: "Поддержка" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <LogoMark />
            <span className="font-mono text-sm font-semibold tracking-[0.25em] text-foreground">
              IMPROVE
            </span>
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-foreground/90 transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/products"
            className="hidden rounded-full p-2 text-muted-foreground transition-colors hover:text-foreground md:inline-flex"
            aria-label="Поиск"
          >
            <Search className="h-4 w-4" />
          </Link>
          <UserMenu />
          <CartButton />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-full p-2 text-muted-foreground transition-colors hover:text-foreground md:hidden"
            aria-label="Меню"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "md:hidden overflow-hidden border-t border-border/50 bg-background/95 transition-[max-height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          open ? "max-h-96" : "max-h-0"
        )}
      >
        <nav className="flex flex-col gap-1 px-4 py-4">
          {CATEGORIES.filter((c) => c.slug !== "all").map((item) => (
            <Link
              key={item.slug}
              href={`/products?category=${item.slug}`}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/support"
            onClick={() => setOpen(false)}
            className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            Поддержка
          </Link>
        </nav>
      </div>
    </header>
  )
}

function LogoMark() {
  return (
    <svg
      viewBox="0 0 32 32"
      className="h-6 w-6 text-primary"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <circle cx="16" cy="16" r="5" fill="currentColor" />
      <circle cx="26" cy="8" r="1.5" fill="currentColor" />
    </svg>
  )
}
