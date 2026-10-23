"use client"

import { useState } from "react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import Logo from "../../../images/food-delivery-logo.png"
import { FieldError } from "../components/field-error"
import { saveAdminEmail } from "../lib/admin-store"

export function AdminLogin({ adminEmail, onLoggedIn }) {
  const isFirstTime = !adminEmail
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")

  function handleSubmit(event) {
    event.preventDefault()
    const value = email.trim().toLowerCase()

    if (!value) {
      setError("Enter your email address")
      return
    }

    if (!/\S+@\S+\.\S+/.test(value)) {
      setError("Enter a valid email address")
      return
    }

   

   
    if (!isFirstTime && value !== adminEmail) {
      setError("This email is not the admin of this dashboard")
      return
    }

    saveAdminEmail(value)
    setError("")
    onLoggedIn(value)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted px-6 py-12">
      <div className="flex w-full max-w-sm flex-col gap-8">
        <div className="flex items-center gap-2">
          <Image src={Logo} alt="NomNom" className="h-8 w-8 object-contain" />
          <div className="leading-tight">
            <p className="text-lg font-bold">
              Nom<span className="text-red-500">Nom</span>
            </p>
            <p className="text-xs text-muted-foreground">Admin dashboard</p>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold">
            {isFirstTime ? "Set the admin email" : "Admin log in"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {isFirstTime
              ? "The first email you enter is saved as the admin of this dashboard."
              : "Only the saved admin email can open this dashboard."}
          </p>
        </div>

        <form className="flex flex-col gap-6" onSubmit={handleSubmit} noValidate>
          <div className="grid gap-1.5">
            <Label htmlFor="admin-email" className="sr-only">
              Email
            </Label>
            <Input
              id="admin-email"
              name="email"
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={!!error}
              className="h-11 border-0 border-b border-input bg-transparent px-0 text-base shadow-none placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:ring-0"
            />
            <FieldError>{error}</FieldError>
          </div>

          <Button
            type="submit"
            size="lg"
            variant="secondary"
            className="h-12 w-full text-base font-semibold"
          >
            {isFirstTime ? "Save as admin" : "Let's Go"}
          </Button>
        </form>
      </div>
    </div>
  )
}
