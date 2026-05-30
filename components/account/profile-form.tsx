"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel, FieldDescription } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export function ProfileForm({
  userId,
  email,
  initialFullName,
  initialPhone,
}: {
  userId: string
  email: string
  initialFullName: string
  initialPhone: string
}) {
  const router = useRouter()
  const [fullName, setFullName] = useState(initialFullName)
  const [phone, setPhone] = useState(initialPhone)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setMessage(null)
    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase
      .from("profiles")
      .update({ full_name: fullName, phone })
      .eq("id", userId)
    setLoading(false)
    if (error) {
      setMessage({ type: "error", text: error.message })
      return
    }
    setMessage({ type: "success", text: "Профиль обновлён" })
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input id="email" type="email" value={email} disabled />
          <FieldDescription>Email нельзя изменить</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="fullName">Полное имя</FieldLabel>
          <Input
            id="fullName"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Александр Иванов"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="phone">Телефон</FieldLabel>
          <Input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+7 (999) 000-00-00"
          />
        </Field>

        {message && (
          <p
            className={`text-sm rounded-md px-3 py-2 border ${
              message.type === "success"
                ? "text-accent bg-accent/10 border-accent/30"
                : "text-destructive bg-destructive/10 border-destructive/30"
            }`}
          >
            {message.text}
          </p>
        )}

        <div className="flex justify-end">
          <Button type="submit" disabled={loading}>
            {loading ? "Сохранение..." : "Сохранить"}
          </Button>
        </div>
      </FieldGroup>
    </form>
  )
}
