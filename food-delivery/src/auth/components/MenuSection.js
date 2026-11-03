"use client"

import { useEffect, useState } from "react"

import { getMenu } from "@/app/_api/api"
import { addToCart } from "@/lib/cart-store"
import FoodCard from "./FoodCard"

export default function MenuSection() {
  const [data, setData] = useState(null)
  const [error, setError] = useState("")

  useEffect(() => {
    getMenu()
      .then(setData)
      .catch(() => setError("Could not load the menu. Please try again later."))
  }, [])

  if (error) {
    return <p className="px-6 py-10 text-sm text-neutral-400 lg:px-[88px]">{error}</p>
  }

  if (!data) {
    return <p className="px-6 py-10 text-sm text-neutral-400 lg:px-[88px]">Loading menu...</p>
  }

  const sections = data.categories
    .map((category) => ({
      ...category,
      foods: data.foods.filter((food) => food.categoryId === category.id),
    }))
    .filter((category) => category.foods.length > 0)

  return (
    <section id="menu" className="flex scroll-mt-4 flex-col gap-10 px-6 py-10 lg:px-[88px]">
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
