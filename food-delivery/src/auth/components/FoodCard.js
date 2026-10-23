"use client"

import { Plus } from "lucide-react"

export default function FoodCard({ food, onAdd }) {
  return (
    <div className="flex flex-col gap-2 rounded-2xl bg-white p-4 text-neutral-900">
      <div className="relative h-[180px] overflow-hidden rounded-xl bg-neutral-200">
        {food.image ? (
          <img
            src={food.image}
            alt={food.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-neutral-500">
            No image
          </div>
        )}

        <button
          type="button"
          aria-label={`Add ${food.name} to cart`}
          onClick={() => onAdd?.(food)}
          className="absolute right-3 bottom-3 flex size-9 items-center justify-center rounded-full bg-white text-red-500 shadow hover:bg-neutral-100"
        >
          <Plus className="size-4" />
        </button>
      </div>

      <div className="flex items-start justify-between gap-2">
        <p className="text-lg font-semibold text-red-500">{food.name}</p>
        <p className="shrink-0 text-lg font-semibold">${food.price.toFixed(2)}</p>
      </div>

      {food.ingredients && (
        <p className="line-clamp-2 text-sm text-neutral-600">{food.ingredients}</p>
      )}
    </div>
  )
}
