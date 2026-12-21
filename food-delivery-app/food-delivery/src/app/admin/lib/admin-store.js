// The admin's session, kept in localStorage separately from the customer's.

const ADMIN_KEY = "nomnom-admin"

export function getAdmin() {
  if (typeof window === "undefined") return null

  try {
    return JSON.parse(window.localStorage.getItem(ADMIN_KEY))
  } catch {
    return null
  }
}

export function getAdminToken() {
  return getAdmin()?.token ?? null
}

export function startSession({ user, token }) {
  window.localStorage.setItem(ADMIN_KEY, JSON.stringify({ email: user.email, token }))
}

export function endSession() {
  window.localStorage.removeItem(ADMIN_KEY)
}

// Turns a failed request into a message. An expired or rejected admin token
// logs the admin out so they see the login form again.
export function adminErrorMessage(error) {
  const status = error.response?.status
  if (status === 401 || status === 403) {
    endSession()
    window.location.reload()
  }
  return error.response?.data?.message || "Something went wrong. Please try again."
}
