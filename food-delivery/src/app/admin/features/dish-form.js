"use client"

import { useState } from "react"
import { ImagePlus, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { Modal } from "../components/modal"
import { FieldError } from "../components/field-error"

export function DishForm({ categories, categoryId, dish, onSave, onDelete, onClose }) {
  const isEdit = !!dish
  const [values, setValues] = useState({
    name: dish?.name || "",
    price: dish?.price != null ? String(dish.price) : "",
    ingredients: dish?.ingredients || "",
    categoryId: dish?.categoryId || categoryId || categories[0]?.id || "",
    image: dish?.image || "",
  })
  const [errors, setErrors] = useState({})

  async function handleImage(event) {
    const file = event.target.files?.[0]
    if (!file) return

    try {
      const image = await fileToDataUrl(file)
      setValues((prev) => ({ ...prev, image }))
    } catch {
      setErrors((prev) => ({ ...prev, image: "Could not read that image" }))
    }
  }

  function removeImage() {
    setValues((prev) => ({ ...prev, image: "" }))
  }

  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  function validate() {
    const nextErrors = {}

    if (!values.name.trim()) {
      nextErrors.name = "Enter the dish name"
    }

    if (!values.price) {
      nextErrors.price = "Enter the price"
    } else if (Number.isNaN(Number(values.price)) || Number(values.price) <= 0) {
      nextErrors.price = "Enter a price bigger than 0"
    }

    if (!values.categoryId) {
      nextErrors.categoryId = "Pick a category"
    }

    return nextErrors
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    onSave({
      name: values.name.trim(),
      price: Number(values.price),
      ingredients: values.ingredients.trim(),
      categoryId: values.categoryId,
      image: values.image,
    })
  }

  return (
    <Modal title={isEdit ? "Edit dish" : "Add new dish"} onClose={onClose}>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
        <div className="grid gap-1.5">
          <Label htmlFor="dish-name">Dish name</Label>
          <Input
            id="dish-name"
            name="name"
            value={values.name}
            onChange={handleChange}
            placeholder="Type dish name"
            aria-invalid={!!errors.name}
            className="h-10"
          />
          <FieldError>{errors.name}</FieldError>
        </div>

        <div className="grid gap-1.5">
          <Label htmlFor="dish-price">Dish price</Label>
          <Input
            id="dish-price"
            name="price"
            type="number"
            step="0.01"
            value={values.price}
            onChange={handleChange}
            placeholder="0.00"
            aria-invalid={!!errors.price}
            className="h-10"
          />
          <FieldError>{errors.price}</FieldError>
        </div>

        <div className="grid gap-1.5">
          <Label htmlFor="dish-category">Category</Label>
          <select
            id="dish-category"
            name="categoryId"
            value={values.categoryId}
            onChange={handleChange}
            className="h-10 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring"
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          <FieldError>{errors.categoryId}</FieldError>
        </div>

        <div className="grid gap-1.5">
          <Label htmlFor="dish-ingredients">Ingredients</Label>
          <textarea
            id="dish-ingredients"
            name="ingredients"
            rows={3}
            value={values.ingredients}
            onChange={handleChange}
            placeholder="List the ingredients"
            className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none focus-visible:border-ring"
          />
        </div>

        <div className="grid gap-1.5">
          <Label htmlFor="dish-image">Food image</Label>
          {values.image ? (
            <div className="relative h-[140px] overflow-hidden rounded-lg">
              <img
                src={values.image}
                alt=""
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                aria-label="Remove image"
                onClick={removeImage}
                className="absolute top-2 right-2 flex size-7 items-center justify-center rounded-full bg-white/90 text-neutral-900 hover:bg-white"
              >
                <X className="size-3.5" />
              </button>
            </div>
          ) : (
            <label
              htmlFor="dish-image"
              className="flex h-[140px] cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-input text-sm text-muted-foreground hover:bg-muted"
            >
              <ImagePlus className="size-5" />
              Choose a file
            </label>
          )}
          <input
            id="dish-image"
            type="file"
            accept="image/*"
            onChange={handleImage}
            className="sr-only"
          />
          <FieldError>{errors.image}</FieldError>
        </div>

        <div className="flex items-center gap-2">
          {isEdit && (
            <Button
              type="button"
              size="lg"
              variant="destructive"
              className="h-10"
              onClick={onDelete}
            >
              Delete
            </Button>
          )}
          <Button type="submit" size="lg" className="h-10 flex-1">
            {isEdit ? "Save changes" : "Add dish"}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

// Shrink the picture before saving so the upload to the server stays small.
const MAX_SIDE = 800

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new window.Image()

    img.onload = () => {
      const scale = Math.min(1, MAX_SIDE / Math.max(img.width, img.height))
      const canvas = document.createElement("canvas")
      canvas.width = Math.round(img.width * scale)
      canvas.height = Math.round(img.height * scale)
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)
      resolve(canvas.toDataURL("image/jpeg", 0.85))
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error("Could not load image"))
    }
    img.src = url
  })
}
