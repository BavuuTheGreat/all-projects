'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"

import { StepOne } from "./features/step-one"
import { StepTwo } from "./features/step-two"

import { signUp } from "@/app/_api/api"
import { saveSession } from "@/lib/session"
import { syncCartAfterLogin } from "@/lib/cart-store"

export default function Signup() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({ email: "" })
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState("")

  function handleStepOneNext(values) {
    setFormData((prev) => ({ ...prev, ...values }))
    setStep(2)
  }

  async function handleStepTwoSubmit(values) {
    setSubmitting(true)
    setSubmitError("")
    try {
      const data = await signUp({ email: formData.email, password: values.password })
      saveSession(data)
      await syncCartAfterLogin()
      router.push("/")
    } catch (error) {
      const status = error.response?.status
      if (status === 409) {
        setSubmitError("This email is already registered. Try logging in instead.")
      } else {
        setSubmitError(error.response?.data?.message || "Something went wrong. Please try again.")
      }
    } finally {
      setSubmitting(false)
    }
  }


  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          {step === 1 ? (
            <StepOne onNext={handleStepOneNext} defaultEmail={formData.email} />
          ) : (
            <StepTwo
              onBack={() => setStep(1)}
              onSubmit={handleStepTwoSubmit}
              submitting={submitting}
              submitError={submitError}
            />
          )}
        </div>
      </div>
      <div className="relative hidden lg:block">
        <img
          src="/delivery-rider.jpg"
          alt="Delivery rider biking through a city street"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
    </div>
  )
}
