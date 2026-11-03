"use client"

import { useState } from "react"
import Link from "next/link"
import { Minus, Plus, Trash2, X } from "lucide-react"

import { getToken } from "@/lib/session"

import { clearCart, placeOrder, removeFromCart, updateQuantity } from "@/lib/cart-store"

export default function CartPanel({ cart, onClose }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const [placing, setPlacing] = useState(false)
  const [message, setMessage] = useState("")

  async function handlePlaceOrder() {
    setPlacing(true)
    setMessage("")
    try {
      const order = await placeOrder()
      setMessage(`Order placed! Total $${order.totalPrice.toFixed(2)}. Track it under your account.`)
    } catch (error) {
      setMessage(error.response?.data?.message || error.message)
    } finally {
      setPlacing(false)
    }
  }

  return (
    <div className="absolute top-12 right-0 z-50 flex w-[340px] flex-col gap-4 rounded-2xl bg-white p-4 text-neutral-900 shadow-xl">
      <div className="flex items-center justify-between">
        <p className="text-lg font-semibold">Your cart</p>
        <button
          type="button"
          aria-label="Close cart"
          onClick={onClose}
          className="flex size-8 items-center justify-center rounded-full hover:bg-neutral-100"
        >
          <X className="size-4" />
        </button>
      </div>

      {message && <p className="text-sm text-neutral-600">{message}</p>}

      {cart.length > 0 && !getToken() && (
        <p className="text-sm text-neutral-600">
          <Link href="/login" className="font-semibold text-red-500 hover:underline">
            Log in
          </Link>{" "}
          to place your order. Your cart will be kept.
        </p>
      )}

      {cart.length === 0 ? (
        <p className="text-sm text-neutral-500">Your cart is empty.</p>
      ) : (
        <>
          <ul className="flex max-h-[320px] flex-col gap-3 overflow-y-auto">
            {cart.map((item) => (
              <li key={item.id} className="flex items-center gap-3">
                <div className="size-12 shrink-0 overflow-hidden rounded-lg bg-neutral-200">
                  {item.image && (
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  )}
                </div>

                <div className="flex min-w-0 flex-1 flex-col">
                  <p className="truncate text-sm font-semibold text-red-500">{item.name}</p>
                  <p className="text-xs text-neutral-500">${item.price.toFixed(2)}</p>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label={`Remove one ${item.name}`}
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="flex size-7 items-center justify-center rounded-full border hover:bg-neutral-100"
                  >
                    <Minus className="size-3" />
                  </button>
                  <span className="w-6 text-center text-sm">{item.quantity}</span>
                  <button
                    type="button"
                    aria-label={`Add one ${item.name}`}
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="flex size-7 items-center justify-center rounded-full border hover:bg-neutral-100"
                  >
                    <Plus className="size-3" />
                  </button>
                </div>

                <button
                  type="button"
                  aria-label={`Remove ${item.name} from cart`}
                  onClick={() => removeFromCart(item.id)}
                  className="text-neutral-400 hover:text-red-500"
                >
                  <Trash2 className="size-4" />
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between border-t pt-3">
            <p className="text-sm text-neutral-500">Total</p>
            <p className="text-lg font-semibold">${total.toFixed(2)}</p>
          </div>

          <button
            type="button"
            onClick={handlePlaceOrder}
            disabled={placing}
            className="rounded-full bg-red-500 py-2 text-sm font-semibold text-white hover:bg-red-600 disabled:opacity-60"
          >
            {placing ? "Placing order..." : "Place order"}
          </button>

          <button
            type="button"
            onClick={clearCart}
            className="text-sm text-neutral-500 hover:text-red-500"
          >
            Clear cart
          </button>
        </>
      )}
    </div>
  )
}
