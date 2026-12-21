import { z } from "zod"

const name = (label) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .regex(/^\p{L}+$/u, `${label} can only contain letters`)

export const stepOneSchema = z.object({
  firstName: name("First name"),
  lastName: name("Last name"),
  username: z
    .string()
    .trim()
    .min(3, "Username must be at least 3 characters")
    .regex(/^[a-zA-Z0-9_]+$/, "Only letters, numbers and _ allowed"),
})

export const stepTwoSchema = z
  .object({
    email: z.email("Enter a valid email"),
    phone: z.string().regex(/^\+?\d{8,15}$/, "Enter a valid phone number"),
    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .regex(/[a-zA-Z]/, "Password must contain a letter")
      .regex(/\d/, "Password must contain a number"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })

const isAdult = (value) => {
  const dob = new Date(value)
  const adult = new Date(dob.getFullYear() + 18, dob.getMonth(), dob.getDate())
  return adult <= new Date()
}

export const stepThreeSchema = z.object({
  dateOfBirth: z
    .string()
    .min(1, "Date of birth is required")
    .refine(isAdult, "You must be at least 18 years old"),
  profileImage: z
    .custom((files) => files instanceof FileList && files.length > 0, "Profile image is required")
    .refine((files) => files[0]?.type.startsWith("image/"), "File must be an image")
    .refine((files) => files[0]?.size <= 4 * 1024 * 1024, "Image must be under 4MB"),
})

/**
 * Global form data shape, shared by every step.
 * @typedef {z.infer<typeof stepOneSchema> & z.infer<typeof stepTwoSchema> & {
 *   dateOfBirth?: string, imageUrl?: string }} FormData
 */

export const STORAGE_KEY = "multi-step-form"
