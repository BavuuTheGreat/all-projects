"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { LogOut, X } from "lucide-react"

import { getMyOrders } from "@/app/_api/api"
import { clearSession } from "@/lib/session"

const statusStyles = {
  pending: "text-neutral-600",
  delivered: "text-emerald-600",
  cancelled: "text-red-600",
}

export default function UserPanel({ user, onClose }) {
  const [orders, setOrders] = useState(null)

  useEffect(() => {
    if (!user) return
    getMyOrders()
      .then(setOrders)
      .catch(() => setOrders([]))
  }, [user])

  return (
    <div className="absolute top-12 right-0 z-50 flex w-[320px] flex-col gap-4 rounded-2xl bg-white p-4 text-neutral-900 shadow-xl">
      <div className="flex items-center justify-between">
        <p className="text-lg font-semibold">{user ? "Your account" : "Welcome"}</p>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="flex size-8 items-center justify-center rounded-full hover:bg-neutral-100"
        >
          <X className="size-4" />
        </button>
      </div>

      {user ? (
        <>
          <p className="truncate text-sm text-neutral-600">{user.email}</p>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold">Your orders</p>
            {orders === null && <p className="text-sm text-neutral-500">Loading...</p>}
            {orders?.length === 0 && <p className="text-sm text-neutral-500">No orders yet.</p>}
            {orders?.length > 0 && (
              <ul className="flex max-h-[240px] flex-col gap-2 overflow-y-auto">
                {orders.map((order) => (
                  <li key={order._id} className="flex items-center justify-between rounded-lg bg-neutral-100 px-3 py-2 text-sm">
                    <div>
                      <p className="font-medium">${order.totalPrice.toFixed(2)}</p>
                      <p className="text-xs text-neutral-500">
                        {new Date(order.createdAt).toLocaleDateString()} ·{" "}
                        {order.items.reduce((sum, item) => sum + item.quantity, 0)} foods
                      </p>
                    </div>
                    <span className={`text-xs font-semibold capitalize ${statusStyles[order.status]}`}>
                      {order.status}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              clearSession()
              onClose()
            }}
            className="flex items-center gap-2 text-sm text-neutral-500 hover:text-red-500"
          >
            <LogOut className="size-4" />
            Log out
          </button>
        </>
      ) : (
        <div className="flex flex-col gap-2">
          <Link
            href="/login"
            className="rounded-full bg-red-500 py-2 text-center text-sm font-semibold text-white hover:bg-red-600"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="rounded-full border py-2 text-center text-sm font-semibold hover:bg-neutral-100"
          >
            Sign up
          </Link>
        </div>
      )}
    </div>
  )
}
