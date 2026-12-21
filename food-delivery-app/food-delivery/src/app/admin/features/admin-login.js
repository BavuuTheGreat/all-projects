"use client"

import { useState } from "react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { adminLogin } from "@/app/_api/api"

import Logo from "../../../images/food-delivery-logo.png"
import { FieldError } from "../components/field-error"

export function AdminLogin({ onLoggedIn }) {
  const [values, setValues] = useState({ email: "", password: "" })
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const email = values.email.trim().toLowerCase()

    if (!email) {
      setError("Enter your email address")
      return
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Enter a valid email address")
      return
    }

    if (!values.password) {
      setError("Enter your password")
      return
    }

    setSubmitting(true)
    setError("")
    try {
      const session = await adminLogin({ email, password: values.password })
      onLoggedIn(session)
    } catch (error) {
      const status = error.response?.status
      if (status === 404) {
        setError("No account found with that email. Sign up on the main site first.")
      } else {
        setError(error.response?.data?.message || "Something went wrong. Please try again.")
      }
    } finally {
      setSubmitting(false)
    }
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
          <h1 className="text-2xl font-bold">Admin log in</h1>
          <p className="text-sm text-muted-foreground">
            Use your NomNom account. The first account to log in here becomes the admin.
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
              value={values.email}
              onChange={handleChange}
              className="h-11 border-0 border-b border-input bg-transparent px-0 text-base shadow-none placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:ring-0"
            />
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="admin-password" className="sr-only">
              Password
            </Label>
            <Input
              id="admin-password"
              name="password"
              type="password"
              placeholder="Password"
              value={values.password}
              onChange={handleChange}
              className="h-11 border-0 border-b border-input bg-transparent px-0 text-base shadow-none placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:ring-0"
            />
          </div>

          <FieldError>{error}</FieldError>

          <Button
            type="submit"
            size="lg"
            variant="secondary"
            disabled={submitting}
            className="h-12 w-full text-base font-semibold"
          >
            {submitting ? "Logging in..." : "Let's Go"}
          </Button>
        </form>
      </div>
    </div>
  )
}
