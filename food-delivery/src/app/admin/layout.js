"use client"

import { useEffect, useState } from "react"

import { AdminLogin } from "./features/admin-login"
import { Sidebar } from "./features/sidebar"
import {
  getAdminEmail,
  isLoggedIn,
  startSession,
  endSession,
} from "./lib/admin-store"

export default function AdminLayout({ children }) {
  const [ready, setReady] = useState(false)
  const [adminEmail, setAdminEmail] = useState(null)
  const [loggedIn, setLoggedIn] = useState(false)


  useEffect(() => {
    setAdminEmail(getAdminEmail())
    setLoggedIn(isLoggedIn())
    setReady(true)
  }, [])

  function handleLoggedIn(email) {
    startSession()
    setAdminEmail(email)
    setLoggedIn(true)
  }

  function handleLogOut() {
    endSession()
    setLoggedIn(false)
  }

  if (!ready) {
    return null
  }

  if (!loggedIn || !adminEmail) {
    return <AdminLogin adminEmail={adminEmail} onLoggedIn={handleLoggedIn} />
  }

  return (
    <div className="flex min-h-screen bg-muted">
      <Sidebar adminEmail={adminEmail} onLogOut={handleLogOut} />
      <main className="flex-1 px-6 py-6">{children}</main>
    </div>
  )
}
