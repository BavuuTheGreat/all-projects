"use client"

import { useEffect, useState } from "react"

import { loadData, DATA_CHANGED_EVENT } from "@/app/admin/lib/admin-store"
import { addToCart } from "@/lib/cart-store"
import FoodCard from "./FoodCard"

export default function MenuSection() {
  const [data, setData] = useState(null)

  // localStorage only exists in the browser, so read it after mounting
  // and refresh whenever the admin page saves something.
  useEffect(() => {
    function refresh() {
      setData(loadData())
    }

    refresh()
    window.addEventListener("storage", refresh)
    window.addEventListener(DATA_CHANGED_EVENT, refresh)

    return () => {
      window.removeEventListener("storage", refresh)
      window.removeEventListener(DATA_CHANGED_EVENT, refresh)
    }
  }, [])

  if (!data) {
    return null
  }

  const sections = data.categories
    .map((category) => ({
      ...category,
      foods: data.foods.filter((food) => food.categoryId === category.id),
    }))
    .filter((category) => category.foods.length > 0)

  return (
    <section className="flex flex-col gap-10 px-6 py-10 lg:px-[88px]">
      {sections.length === 0 && (
        <p className="text-sm text-neutral-400">
          No dishes yet. Add some from the admin page.
        </p>
      )}

      {sections.map((category) => (
        <div key={category.id} className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold text-white">{category.name}</h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {category.foods.map((food) => (
              <FoodCard key={food.id} food={food} onAdd={addToCart} />
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
