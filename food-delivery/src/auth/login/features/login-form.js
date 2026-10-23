"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ChevronLeft } from 'lucide-react';

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { FieldError } from "../components/field-error"
import { login } from "@/app/_api/api"

export function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const justSignedUp = searchParams.get("signedUp") === "1"
  const [values, setValues] = useState({ email: "", password: "" })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)




  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  function validate() {
    const nextErrors = {}

    if (!values.email) {
      nextErrors.email = "Enter your email address"
    } else if (!/\S+@\S+\.\S+/.test(values.email)) {
      nextErrors.email = "Enter a valid email address"
    }

    if (!values.password) {
      nextErrors.password = "Enter your password"
    }

    return nextErrors
  }




  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    setSubmitting(true)
    try {
      const data = await login(values)
      localStorage.setItem("user", JSON.stringify(data.user))
      router.push("/home")
    } catch (error) {
      const status = error.response?.status
      if (status === 404) {
        setErrors({ email: "No account found with that email" })
      } else if (status === 401) {
        setErrors({ password: "Incorrect password" })
      } else {
        setErrors({ form: error.response?.data?.message || "Something went wrong. Please try again." })
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <button
        type="button"
        aria-label="Go back"
        onClick={() => router.back()}
        className="flex size-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted"
      >
        <ChevronLeft className="size-5" />
      </button>

      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold">Log in</h1>
        <p className="text-sm text-muted-foreground">
          Log in to enjoy your favorite dishes.
        </p>
      </div>

      {justSignedUp && (
        <p className="rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
          Account created! Log in to continue.
        </p>
      )}

      <form className="flex flex-col gap-6" onSubmit={handleSubmit} noValidate>
        <div className="grid gap-1.5">
          <Label htmlFor="email" className="sr-only">
            Email
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email address"
            value={values.email}
            onChange={handleChange}
            aria-invalid={!!errors.email}
            className="h-11 rounded-1 border-1 border-b border-input bg-transparent px-0 text-base shadow-none placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:ring-0"
          />
          <FieldError>{errors.email}</FieldError>
        </div>

        <div className="grid gap-1.5">
          <Label htmlFor="password" className="sr-only">
            Password
          </Label>
          <Input
            id="password"
            name="password"
            type="password"
            placeholder="Password"
            value={values.password}
            onChange={handleChange}
            aria-invalid={!!errors.password}
            className="h-11 gap-1 rounded-1 border-1 border-b border-input bg-transparent px-0 text-base shadow-none placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:ring-0"
          />
          <FieldError>{errors.password}</FieldError>
          <a
            href="#"
            className="text-sm text-foreground underline-offset-4 hover:underline"
          >
            Forgot password?
          </a>
        </div>

        <FieldError>{errors.form}</FieldError>

        <Button
          type="submit"
          size="lg"
          variant="secondary"
          disabled={submitting}
          className="mt-2 h-12 w-full rounded-1 text-base font-semibold"
        >
          {submitting ? "Logging in..." : "Let's Go"}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Don't have an account?{" "}
        <a href="/signup" className="text-primary underline-offset-4 hover:underline">
          Sign up
        </a>
      </p>
    </div>
  )
}
