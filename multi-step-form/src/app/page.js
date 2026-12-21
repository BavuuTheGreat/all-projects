"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StepOne, StepTwo, StepThree } from "@/components/Steps"
import ShinyText from "@/components/ShinyText"
import { STORAGE_KEY } from "@/lib/schemas"

const TOTAL = 3

export default function Home() {
  const [step, setStep] = useState(1)
  /** @type {[import("@/lib/schemas").FormData, Function]} */
  const [data, setData] = useState({})
  const [ready, setReady] = useState(false)
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState("")

  // Restore saved progress once on load (localStorage only exists in the browser).
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect */
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
      if (saved) {
        setData(saved.data)
        setStep(saved.step)
      }
    } catch {}
    setReady(true)
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [])

  // Save progress whenever it changes.
  useEffect(() => {
    // Passwords are never written to localStorage.
    const { password, confirmPassword, ...safe } = data
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify({ step, data: safe }))
  }, [ready, step, data])

  const next = (values) => {
    setData((d) => ({ ...d, ...values }))
    setStep((s) => s + 1)
  }
  const back = () => setStep((s) => s - 1)

  const submit = async ({ dateOfBirth, profileImage }) => {
    setLoading(true)
    setServerError("")
    try {
      const body = new FormData()
      body.append("file", profileImage[0])
      const res = await fetch("/api/upload", { method: "POST", body })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      next({ dateOfBirth, imageUrl: json.url })
    } catch (e) {
      setServerError(e.message || "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    localStorage.removeItem(STORAGE_KEY)
    setData({})
    setStep(1)
  }

  if (!ready) {
    return <main className="flex flex-1 items-center justify-center text-muted-foreground">Loading…</main>
  }

  return (
    <main className="flex flex-1 items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-md">
        {step > TOTAL ? (
          <CardContent className="grid justify-items-center gap-3 py-6 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {data.imageUrl && <img src={data.imageUrl} alt="Avatar" className="size-24 rounded-full object-cover" />}
            <h1 className="text-2xl font-semibold">
              <ShinyText text={`You're all set, ${data.firstName}! 🔥`} />
            </h1>
            <p className="text-muted-foreground">We have received your submission. Thank you!</p>
            <Button variant="outline" onClick={reset}>Start over</Button>
          </CardContent>
        ) : (
          <>
            <CardHeader>
              <CardTitle className="text-2xl">
                <ShinyText text="Join Us! 😎" />
              </CardTitle>
              <CardDescription>Please provide all current information accurately.</CardDescription>
              <div className="mt-3 flex gap-1.5">
                {Array.from({ length: TOTAL }, (_, i) => (
                  <div key={i} className={`h-1.5 flex-1 rounded-full ${i < step ? "bg-primary" : "bg-muted"}`} />
                ))}
              </div>
              <p className="text-xs text-muted-foreground">Step {step} of {TOTAL}</p>
            </CardHeader>
            <CardContent>
              {step === 1 && <StepOne defaultValues={data} onNext={next} />}
              {step === 2 && <StepTwo defaultValues={data} onNext={next} onBack={back} />}
              {step === 3 && (
                <StepThree defaultValues={data} onNext={submit} onBack={back} loading={loading} serverError={serverError} />
              )}
            </CardContent>
          </>
        )}
      </Card>
    </main>
  )
}
