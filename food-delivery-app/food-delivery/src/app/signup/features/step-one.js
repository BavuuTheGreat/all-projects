'use client'

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ChevronLeft } from 'lucide-react';

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { FieldError } from "./components/field-error"

export function StepOne({ onNext, defaultEmail = "" }) {
    const router = useRouter()
    const [values, setValues] = useState({ email: defaultEmail })
    const [errors, setErrors] = useState({})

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

        return nextErrors
    }

    function handleSubmit(event) {
        event.preventDefault()
        const nextErrors = validate()
        setErrors(nextErrors)

        if (Object.keys(nextErrors).length === 0) {
            onNext?.(values)
        }
    }

    
    

    return (
        <div className="flex flex-col gap-8">
            <button
                type="button"
                aria-label="Go Back"
                onClick={() => router.push("/")}
                className="flex size-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted"
            >
                <ChevronLeft className="size-5" />
            </button>

            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold">Create your account</h1>
                <p className="text-sm text-muted-foreground">
                    Sign up to explore your favorite dishes.
                </p>
            </div>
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

                <Button
                    type="submit"
                    size="lg"
                    variant="secondary"
                    className="mt-2 h-12 w-full rounded-1 text-base font-semibold"
                >
                    Let&apos;s Go
                </Button>
            </form>
            <p className="text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link href="/login" className="text-primary underline-offset-4 hover:underline">
                    Log in
                </Link>
            </p>
        </div>
    )
}