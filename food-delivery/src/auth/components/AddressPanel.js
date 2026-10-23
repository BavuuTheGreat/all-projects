"use client"

import { useState } from "react"
import { X } from "lucide-react"

import { saveAddress } from "@/lib/cart-store"

export default function AddressPanel({ address, onClose }) {
  const [value, setValue] = useState(address)
  const [error, setError] = useState("")

  function handleSubmit(event) {
    event.preventDefault()
    const next = value.trim()

    if (!next) {
      setError("Enter your delivery address")
      return
    }

    saveAddress(next)
    onClose()
  }

  return (
    <div className="absolute top-12 right-0 z-50 flex w-[340px] flex-col gap-4 rounded-2xl bg-white p-4 text-neutral-900 shadow-xl">
      <div className="flex items-center justify-between">
        <p className="text-lg font-semibold">Delivery address</p>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="flex size-8 items-center justify-center rounded-full hover:bg-neutral-100"
        >
          <X className="size-4" />
        </button>
      </div>

      <form className="flex flex-col gap-3" onSubmit={handleSubmit} noValidate>
        <textarea
          rows={3}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="District, khoroo, building, apartment"
          className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-neutral-900"
        />
        {error && <p className="text-sm text-red-500">{error}</p>}
        <button
          type="submit"
          className="rounded-full bg-red-500 py-2 text-sm font-semibold text-white hover:bg-red-600"
        >
          Save address
        </button>
      </form>
    </div>
  )
}
