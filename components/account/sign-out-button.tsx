"use client"

import type React from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"

export function SignOutButton({ children }: { children: React.ReactNode }) {
  const router = useRouter()

  async function handleSignOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
    router.refresh()
  }

  return (
    <button type="button" onClick={handleSignOut} className="w-full text-left">
      {children}
    </button>
  )
}
