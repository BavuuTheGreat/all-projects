"use client"

import { useEffect, useState } from "react"

import {
  getMenu,
  createCategory,
  deleteCategory as deleteCategoryOnServer,
  createFood,
  updateFood,
  deleteFood,
} from "@/app/_api/api"

import { CategoryList } from "./features/category-list"
import { DishList } from "./features/dish-list"
import { DishForm } from "./features/dish-form"
import { adminErrorMessage } from "./lib/admin-store"

export default function FoodMenuPage() {
  const [data, setData] = useState(null)
  const [selectedId, setSelectedId] = useState("all")
  const [form, setForm] = useState(null)
  const [error, setError] = useState("")

  async function reload() {
    try {
      setData(await getMenu())
    } catch (error) {
      setError(adminErrorMessage(error))
    }
  }

  useEffect(() => {
    getMenu()
      .then(setData)
      .catch((error) => setError(adminErrorMessage(error)))
  }, [])

  // Runs a change on the server, then reloads the menu.
  async function run(request) {
    setError("")
    try {
      await request()
      await reload()
      return true
    } catch (error) {
      setError(adminErrorMessage(error))
      return false
    }
  }

  if (!data) {
    return error ? <p className="text-sm text-destructive">{error}</p> : null
  }

  const { categories, foods } = data

  const shownCategories =
    selectedId === "all"
      ? categories
      : categories.filter((category) => category.id === selectedId)

  function addCategory(name) {
    run(() => createCategory(name))
  }

  function deleteCategory(categoryId) {
    run(() => deleteCategoryOnServer(categoryId))
    if (selectedId === categoryId) {
      setSelectedId("all")
    }
  }

  async function saveDish(values, dish) {
    const saved = await run(() => (dish ? updateFood(dish.id, values) : createFood(values)))
    if (saved) setForm(null)
  }

  async function deleteDish(dish) {
    if (!dish) return
    const deleted = await run(() => deleteFood(dish.id))
    if (deleted) setForm(null)
  }

  return (
    <div className="flex flex-col gap-6">
      {error && (
        <p className="rounded-xl bg-background p-4 text-sm text-destructive">{error}</p>
      )}

      <CategoryList
        categories={categories}
        foods={foods}
        selectedId={selectedId}
        onSelect={setSelectedId}
        onAdd={addCategory}
        onDelete={deleteCategory}
      />

      {categories.length === 0 && (
        <p className="rounded-xl bg-background p-6 text-sm text-muted-foreground">
          No categories yet. Add one to start building the menu.
        </p>
      )}

      {shownCategories.map((category) => (
        <DishList
          key={category.id}
          category={category}
          foods={foods.filter((food) => food.categoryId === category.id)}
          onAdd={(categoryId) => setForm({ categoryId, dish: null })}
          onEdit={(dish) => setForm({ categoryId: dish.categoryId, dish })}
        />
      ))}

      {form && (
        <DishForm
          categories={categories}
          categoryId={form.categoryId}
          dish={form.dish}
          onSave={(values) => saveDish(values, form.dish)}
          onDelete={() => deleteDish(form.dish)}
          onClose={() => setForm(null)}
        />
      )}
    </div>
  )
}
