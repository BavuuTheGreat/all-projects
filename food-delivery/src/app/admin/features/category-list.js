"use client"

import { useState } from "react"
import { Plus, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { Modal } from "../components/modal"
import { FieldError } from "../components/field-error"

export function CategoryList({
  categories,
  foods,
  selectedId,
  onSelect,
  onAdd,
  onDelete,
}) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [error, setError] = useState("")

  function countFoods(categoryId) {
    return foods.filter((food) => food.categoryId === categoryId).length
  }

  function handleSubmit(event) {
    event.preventDefault()
    const value = name.trim()

    if (!value) {
      setError("Enter a category name")
      return
    }

    const exists = categories.some(
      (category) => category.name.toLowerCase() === value.toLowerCase()
    )
    if (exists) {
      setError("That category already exists")
      return
    }

    onAdd(value)
    setName("")
    setError("")
    setOpen(false)
  }

  

  return (
    <div className="rounded-xl bg-background p-6">
      <h2 className="mb-4 text-xl font-semibold">Dishes category</h2>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onSelect("all")}
          className={
            selectedId === "all"
              ? "rounded-full border border-red-500 bg-white px-4 py-2 text-sm font-medium"
              : "rounded-full border border-border bg-white px-4 py-2 text-sm font-medium hover:bg-muted"
          }
        >
          All Dishes
          <span className="ml-2 rounded-full bg-neutral-900 px-2 py-0.5 text-xs text-white">
            {foods.length}
          </span>
        </button>

        {categories.map((category) => (
          <span key={category.id} className="group/chip relative">
            <button
              type="button"
              onClick={() => onSelect(category.id)}
              className={
                selectedId === category.id
                  ? "rounded-full border border-red-500 bg-white px-4 py-2 text-sm font-medium"
                  : "rounded-full border border-border bg-white px-4 py-2 text-sm font-medium hover:bg-muted"
              }
            >
              {category.name}
              <span className="ml-2 rounded-full bg-neutral-900 px-2 py-0.5 text-xs text-white">
                {countFoods(category.id)}
              </span>
            </button>
            <button
              type="button"
              aria-label={`Delete ${category.name}`}
              onClick={() => onDelete(category.id)}
              className="absolute -top-1.5 -right-1.5 hidden size-5 items-center justify-center rounded-full bg-destructive text-white group-hover/chip:flex"
            >
              <Trash2 className="size-3" />
            </button>
          </span>
        ))}

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex size-9 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600"
          aria-label="Add new category"
        >
          <Plus className="size-4" />
        </button>
      </div>

      {open && (
        <Modal title="Add new category" onClose={() => setOpen(false)}>
          <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
            <div className="grid gap-1.5">
              <Label htmlFor="category-name">Category name</Label>
              <Input
                id="category-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Type category name"
                aria-invalid={!!error}
                className="h-10"
              />
              <FieldError>{error}</FieldError>
            </div>

            <Button type="submit" size="lg" className="h-10 w-full">
              Add category
            </Button>
          </form>
        </Modal>
      )}
    </div>
  )
}
