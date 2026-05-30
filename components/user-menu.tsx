"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { User, LogOut, Package, Settings } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function UserMenu() {
  const [email, setEmail] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const supabase = createClient()

    supabase.auth.getUser().then(({ data }) => {
      setEmail(data.user?.email ?? null)
      setLoading(false)
    })

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user?.email ?? null)
    })

    return () => {
      sub.subscription.unsubscribe()
    }
  }, [])

  async function handleSignOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    setEmail(null)
    window.location.href = "/"
  }

  if (loading) {
    return <div className="h-9 w-9" aria-hidden />
  }

  if (!email) {
    return (
      <div className="flex items-center gap-2">
        <Link
          href="/auth/login"
          className="hidden sm:inline-flex text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          Войти
        </Link>
        <Link
          href="/auth/sign-up"
          className="hidden sm:inline-flex items-center rounded-full border border-border bg-card/40 px-3.5 py-1.5 text-sm text-foreground transition hover:bg-card/80"
        >
          Регистрация
        </Link>
        <Link
          href="/auth/login"
          className="sm:hidden rounded-full p-2 text-muted-foreground transition-colors hover:text-foreground"
          aria-label="Вход"
        >
          <User className="h-4 w-4" />
        </Link>
      </div>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="rounded-full p-2 text-muted-foreground transition-colors hover:text-foreground data-[state=open]:text-foreground"
        aria-label="Меню аккаунта"
      >
        <User className="h-4 w-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="truncate">{email}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/account" className="flex items-center gap-2 cursor-pointer">
            <User className="h-4 w-4" />
            Личный кабинет
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/account/orders" className="flex items-center gap-2 cursor-pointer">
            <Package className="h-4 w-4" />
            Мои заказы
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/account/settings" className="flex items-center gap-2 cursor-pointer">
            <Settings className="h-4 w-4" />
            Настройки
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={handleSignOut} className="cursor-pointer">
          <LogOut className="h-4 w-4 mr-2" />
          Выйти
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
