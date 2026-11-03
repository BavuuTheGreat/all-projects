// Cart kept in localStorage so it survives a page refresh, and copied to the
// server for logged-in users so it is saved in the database.
// Each item: { id, name, price, image, quantity }

import { getCart as getCartFromServer, saveCart as saveCartToServer, placeOrder as placeOrderOnServer } from "@/app/_api/api"
import { getToken } from "@/lib/session"

const CART_KEY = "nomnom-cart"

// Fired on window after every change so the header badge / cart panel update.
export const CART_CHANGED_EVENT = "nomnom-cart-changed"

export function loadCart() {
  if (typeof window === "undefined") return []

  try {
    const saved = JSON.parse(window.localStorage.getItem(CART_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

const ADDRESS_KEY = "nomnom-address"

export function loadAddress() {
  if (typeof window === "undefined") return ""
  return window.localStorage.getItem(ADDRESS_KEY) || ""
}

export function saveAddress(address) {
  window.localStorage.setItem(ADDRESS_KEY, address)
  window.dispatchEvent(new Event(CART_CHANGED_EVENT))
}

// Images are left out: they are big data URLs and only needed for display.
function toServerItems(cart) {
  return cart.map(({ id, name, price, quantity }) => ({ id, name, price, quantity }))
}

function saveCart(cart) {
  window.localStorage.setItem(CART_KEY, JSON.stringify(cart))
  window.dispatchEvent(new Event(CART_CHANGED_EVENT))

  if (getToken()) {
    saveCartToServer({ items: toServerItems(cart) }).catch((error) => {
      console.error("Could not save cart:", error.message)
    })
  }
}

export function addToCart(food) {
  const cart = loadCart()
  const existing = cart.find((item) => item.id === food.id)

  if (existing) {
    existing.quantity += 1
  } else {
    cart.push({
      id: food.id,
      name: food.name,
      price: food.price,
      image: food.image || null,
      quantity: 1,
    })
  }

  saveCart(cart)
}

export function updateQuantity(id, quantity) {
  const cart = loadCart()
    .map((item) => (item.id === id ? { ...item, quantity } : item))
    .filter((item) => item.quantity > 0)

  saveCart(cart)
}

export function removeFromCart(id) {
  saveCart(loadCart().filter((item) => item.id !== id))
}

export function clearCart() {
  saveCart([])
}

// Call right after logging in. A cart filled while logged out is saved to the
// account; otherwise the cart saved on the account is brought back.
export async function syncCartAfterLogin() {
  const cart = loadCart()
  if (cart.length > 0) {
    saveCart(cart)
    return
  }

  try {
    const saved = await getCartFromServer()
    if (saved?.items?.length) {
      saveCart(
        saved.items.map(({ foodId, name, price, quantity }) => ({
          id: foodId,
          name,
          price,
          image: null,
          quantity,
        }))
      )
    }
  } catch (error) {
    console.error("Could not load saved cart:", error.message)
  }
}

// Sends the cart to the server as a new order, then empties it.
// Throws if the user is not logged in, has no address, or the request fails.
export async function placeOrder() {
  if (!getToken()) {
    throw new Error("Please log in to place an order")
  }

  const address = loadAddress()
  if (!address) {
    throw new Error("Add a delivery address first")
  }

  const cart = loadCart()
  const { order } = await placeOrderOnServer({ items: toServerItems(cart), address })
  clearCart()
  return order
}
