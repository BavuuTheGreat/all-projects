"use client"

import { Plus, Pencil } from "lucide-react"

export function DishList({ category, foods, onAdd, onEdit }) {
  return (
    <div className="rounded-xl bg-background p-6">
      <h3 className="mb-4 text-lg font-semibold">
        {category.name}
        <span className="ml-2 text-sm font-normal text-muted-foreground">
          ({foods.length})
        </span>
      </h3>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <button
          type="button"
          onClick={() => onAdd(category.id)}
          className="flex min-h-[220px] flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-red-500 p-6 text-sm text-muted-foreground hover:bg-muted"
        >
          <span className="flex size-10 items-center justify-center rounded-full bg-red-500 text-white">
            <Plus className="size-5" />
          </span>
          Add new Dish to {category.name}
        </button>

        {foods.map((food) => (
          <div
            key={food.id}
            className="flex min-h-[220px] flex-col gap-2 rounded-xl border border-border p-4"
          >
            {food.image ? (
              <img
                src={food.image}
                alt={food.name}
                className="h-[120px] w-full rounded-lg object-cover"
              />
            ) : (
              <div className="h-[120px] rounded-lg bg-muted" />
            )}

            <div className="flex items-start justify-between gap-2">
              <p className="font-medium text-red-500">{food.name}</p>
              <button
                type="button"
                aria-label={`Edit ${food.name}`}
                onClick={() => onEdit(food)}
                className="flex size-7 shrink-0 items-center justify-center rounded-full hover:bg-muted"
              >
                <Pencil className="size-3.5" />
              </button>
            </div>

            <p className="text-sm font-medium">${food.price.toFixed(2)}</p>
            <p className="line-clamp-3 text-xs text-muted-foreground">
              {food.ingredients}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
