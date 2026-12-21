"use client"

import { useEffect, useState } from "react"

import { AdminLogin } from "./features/admin-login"
import { Sidebar } from "./features/sidebar"
import { getAdmin, startSession, endSession } from "./lib/admin-store"

export default function AdminLayout({ children }) {
  const [ready, setReady] = useState(false)
  const [adminEmail, setAdminEmail] = useState(null)

  useEffect(() => {
    setAdminEmail(getAdmin()?.email ?? null)
    setReady(true)
  }, [])

  function handleLoggedIn(session) {
    startSession(session)
    setAdminEmail(session.user.email)
  }

  function handleLogOut() {
    endSession()
    setAdminEmail(null)
  }

  if (!ready) {
    return null
  }

  if (!adminEmail) {
    return <AdminLogin onLoggedIn={handleLoggedIn} />
  }

  return (
    <div className="flex min-h-screen bg-muted">
      <Sidebar adminEmail={adminEmail} onLogOut={handleLogOut} />
      <main className="flex-1 px-6 py-6">{children}</main>
    </div>
  )
}
