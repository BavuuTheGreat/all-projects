import { Suspense } from "react"
import { LoginForm } from "@/auth/login/features/login-form"

export default function Home() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <Suspense fallback={null}>
            <LoginForm />
          </Suspense>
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
