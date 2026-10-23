'use client'

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ChevronLeft } from 'lucide-react';

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

import { FieldError } from "./components/field-error"

const STRONG_PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/

function isStrongPassword(password) {
    return STRONG_PASSWORD_REGEX.test(password)
}

export function StepTwo({ onBack, onSubmit, submitting = false, submitError = "" }) {
    const router = useRouter()
    const [values, setValues] = useState({ password: "", confirmPassword: "" })
    const [errors, setErrors] = useState({})
    const [showPassword, setShowPassword] = useState(false)

    function handleChange(event) {
        const { name, value } = event.target
        setValues((prev) => ({ ...prev, [name]: value }))
    }

    function validate() {
        const nextErrors = {}

        if (!values.password) {
            nextErrors.password = "Create a strong password"
        } else if (!isStrongPassword(values.password)) {
            nextErrors.password = "Weak password. Use numbers and symbols."
        }

        if (!values.confirmPassword) {
            nextErrors.confirmPassword = "Confirm your password"
        } else if (values.confirmPassword !== values.password) {
            nextErrors.confirmPassword = "Passwords do not match"
        }

        return nextErrors
    }

    function handleSubmit(event) {
        event.preventDefault()
        const nextErrors = validate()
        setErrors(nextErrors)

        if (Object.keys(nextErrors).length === 0) {
            onSubmit?.(values)
        }
    }

    function handleBack() {
        if (onBack) {
            onBack()
        } else {
            router.back()
        }
    }

    const inputType = showPassword ? "text" : "password"

    return (
        <div className="flex flex-col gap-8">
            <button
                type="button"
                aria-label="Go Back"
                onClick={handleBack}
                className="flex size-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted"
            >
                <ChevronLeft className="size-5" />
            </button>

            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold">Create a strong password</h1>
                <p className="text-sm text-muted-foreground">
                    Use at least 8 characters with letters, numbers and a symbol.
                </p>
            </div>
            <form className="flex flex-col gap-6" onSubmit={handleSubmit} noValidate>
                <div className="grid gap-1.5">
                    <Label htmlFor="password" className="sr-only">
                        Password
                    </Label>
                    <Input
                        id="password"
                        name="password"
                        type={inputType}
                        placeholder="Password"
                        value={values.password}
                        onChange={handleChange}
                        aria-invalid={!!errors.password}
                        className="h-11 rounded-1 border-1 border-b border-input bg-transparent px-0 text-base shadow-none placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:ring-0"
                    />
                    <FieldError>{errors.password}</FieldError>
                </div>

                <div className="grid gap-1.5">
                    <Label htmlFor="confirmPassword" className="sr-only">
                        Confirm
                    </Label>
                    <Input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={inputType}
                        placeholder="Confirm"
                        value={values.confirmPassword}
                        onChange={handleChange}
                        aria-invalid={!!errors.confirmPassword}
                        className="h-11 rounded-1 border-1 border-b border-input bg-transparent px-0 text-base shadow-none placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:ring-0"
                    />
                    <FieldError>{errors.confirmPassword}</FieldError>
                </div>

                <Label htmlFor="showPassword" className="cursor-pointer">
                    <Checkbox
                        id="showPassword"
                        checked={showPassword}
                        onCheckedChange={setShowPassword}
                    />
                    Show password
                </Label>

                <FieldError>{submitError}</FieldError>

                <Button
                    type="submit"
                    size="lg"
                    variant="secondary"
                    disabled={submitting}
                    className="mt-2 h-12 w-full rounded-1 text-base font-semibold"
                >
                    {submitting ? "Signing up..." : "Let's Go"}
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
