"use client"

import { useEffect, useState } from "react"

import { CategoryList } from "./features/category-list"
import { DishList } from "./features/dish-list"
import { DishForm } from "./features/dish-form"
import { loadData, saveData, newId } from "./lib/admin-store"

export default function FoodMenuPage() {
  const [data, setData] = useState(null)
  const [selectedId, setSelectedId] = useState("all")
  const [form, setForm] = useState(null)

  useEffect(() => {
    setData(loadData())
  }, [])

  function update(next) {
    setData(next)
    saveData(next)
  }

  if (!data) {
    return null
  }

  const { categories, foods } = data

  const shownCategories =
    selectedId === "all"
      ? categories
      : categories.filter((category) => category.id === selectedId)

  function addCategory(name) {
    update({ ...data, categories: [...categories, { id: newId(), name }] })
  }

  function deleteCategory(categoryId) {
    update({
      ...data,
      categories: categories.filter((category) => category.id !== categoryId),
      foods: foods.filter((food) => food.categoryId !== categoryId),
    })
    if (selectedId === categoryId) {
      setSelectedId("all")
    }
  }

  function saveDish(values, dish) {
    if (dish) {
      update({
        ...data,
        foods: foods.map((food) =>
          food.id === dish.id ? { ...food, ...values } : food
        ),
      })
    } else {
      update({ ...data, foods: [...foods, { id: newId(), ...values }] })
    }
    setForm(null)
  }

  function deleteDish(dish) {
    if (!dish) return
    update({ ...data, foods: foods.filter((food) => food.id !== dish.id) })
    setForm(null)
  }

  return (
    <div className="flex flex-col gap-6">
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
