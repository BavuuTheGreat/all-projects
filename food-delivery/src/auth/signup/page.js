'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"

import { StepOne } from "./features/step-one"
import { StepTwo } from "./features/step-two"

import { signUp } from "@/app/_api/api"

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
      await signUp({ email: formData.email, password: values.password })
      router.push("/login?signedUp=1")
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

  const processForm = async (data) => {
    try {
      console.log(data);
      
      const response = await server.post("/auth/sign-up", {
        email: data.email,
        password: data.password,
      });

      localStorage.setItem("user", JSON.stringify(response.data.user));

      router.push('/admin')
    }catch(err) {
      console.log(err)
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
