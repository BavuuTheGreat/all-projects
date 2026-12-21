"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { stepOneSchema, stepTwoSchema, stepThreeSchema } from "@/lib/schemas"

function Field({ id, label, error, ...props }) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>
        {label} <span className="text-destructive">*</span>
      </Label>
      <Input id={id} aria-invalid={!!error} {...props} />
      {error && <p className="text-sm text-destructive">{error.message}</p>}
    </div>
  )
}

function Buttons({ onBack, label = "Continue", loading }) {
  return (
    <div className="mt-2 flex gap-2">
      {onBack && (
        <Button type="button" variant="outline" className="h-10 flex-1" onClick={onBack} disabled={loading}>
          ← Back
        </Button>
      )}
      <Button type="submit" className="h-10 flex-[2]" disabled={loading}>
        {loading ? "Uploading…" : `${label} →`}
      </Button>
    </div>
  )
}

export function StepOne({ defaultValues, onNext }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(stepOneSchema),
    defaultValues,
  })
  return (
    <form onSubmit={handleSubmit(onNext)} className="grid gap-4">
      <Field id="firstName" label="First name" placeholder="Your first name" error={errors.firstName} {...register("firstName")} />
      <Field id="lastName" label="Last name" placeholder="Your last name" error={errors.lastName} {...register("lastName")} />
      <Field id="username" label="Username" placeholder="Your username" error={errors.username} {...register("username")} />
      <Buttons />
    </form>
  )
}

export function StepTwo({ defaultValues, onNext, onBack }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(stepTwoSchema),
    defaultValues,
  })
  return (
    <form onSubmit={handleSubmit(onNext)} className="grid gap-4">
      <Field id="email" label="Email" type="email" placeholder="you@example.com" error={errors.email} {...register("email")} />
      <Field id="phone" label="Phone number" type="tel" placeholder="99112233" error={errors.phone} {...register("phone")} />
      <Field id="password" label="Password" type="password" placeholder="Your password" error={errors.password} {...register("password")} />
      <Field id="confirmPassword" label="Confirm password" type="password" placeholder="Confirm password" error={errors.confirmPassword} {...register("confirmPassword")} />
      <Buttons onBack={onBack} />
    </form>
  )
}

export function StepThree({ defaultValues, onNext, onBack, loading, serverError }) {
  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    resolver: zodResolver(stepThreeSchema),
    defaultValues,
  })
  const files = watch("profileImage")
  const [preview, setPreview] = useState(null)

  // File preview: object URL for the picked image, freed when it changes.
  useEffect(() => {
    const file = files?.[0]
    if (!file?.type?.startsWith("image/")) return setPreview(null)
    const url = URL.createObjectURL(file)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [files])

  return (
    <form onSubmit={handleSubmit(onNext)} className="grid gap-4">
      <Field id="dateOfBirth" label="Date of birth" type="date" error={errors.dateOfBirth} {...register("dateOfBirth")} />
      <div className="grid gap-1.5">
        <Label htmlFor="profileImage">
          Profile image <span className="text-destructive">*</span>
        </Label>
        <label
          htmlFor="profileImage"
          className="flex h-44 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-dashed bg-muted/50 text-sm text-muted-foreground"
        >
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview} alt="Preview" className="h-full w-full object-cover" />
          ) : (
            "Click to add image"
          )}
        </label>
        <input id="profileImage" type="file" accept="image/*" className="hidden" {...register("profileImage")} />
        {errors.profileImage && <p className="text-sm text-destructive">{errors.profileImage.message}</p>}
      </div>
      {serverError && <p className="rounded-md bg-destructive/10 p-2 text-sm text-destructive">{serverError}</p>}
      <Buttons onBack={onBack} label="Submit" loading={loading} />
    </form>
  )
}
