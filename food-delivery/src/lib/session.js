// The logged-in customer, kept in localStorage: { id, email, role } and a token.

const USER_KEY = "user"
const TOKEN_KEY = "token"

// Fired on window when someone logs in or out so the header can update.
export const SESSION_CHANGED_EVENT = "nomnom-session-changed"

export function getUser() {
  if (typeof window === "undefined") return null

  try {
    return JSON.parse(window.localStorage.getItem(USER_KEY))
  } catch {
    return null
  }
}

export function getToken() {
  if (typeof window === "undefined") return null
  return window.localStorage.getItem(TOKEN_KEY)
}

export function saveSession({ user, token }) {
  window.localStorage.setItem(USER_KEY, JSON.stringify(user))
  window.localStorage.setItem(TOKEN_KEY, token)
  window.dispatchEvent(new Event(SESSION_CHANGED_EVENT))
}

export function clearSession() {
  window.localStorage.removeItem(USER_KEY)
  window.localStorage.removeItem(TOKEN_KEY)
  window.dispatchEvent(new Event(SESSION_CHANGED_EVENT))
}
