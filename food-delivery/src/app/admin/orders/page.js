"use client"

import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { getAllOrders, updateOrderStatus } from "@/app/_api/api"

import { Modal } from "../components/modal"
import { OrdersTable, states } from "../features/orders-table"
import { adminErrorMessage } from "../lib/admin-store"

// How often the page checks the server for new orders.
const REFRESH_MS = 30_000

// "YYYY-MM-DD" for a date in the admin's own time zone. Orders are grouped by
// this key, so "today" starts at the admin's local midnight.
function dayKey(date) {
  const d = new Date(date)
  const month = String(d.getMonth() + 1).padStart(2, "0")
  const day = String(d.getDate()).padStart(2, "0")
  return `${d.getFullYear()}-${month}-${day}`
}

function shiftDay(key, days) {
  const [year, month, day] = key.split("-").map(Number)
  return dayKey(new Date(year, month - 1, day + days))
}

function dayLabel(key, today) {
  if (key === today) return "Today"
  if (key === shiftDay(today, -1)) return "Yesterday"
  const [year, month, day] = key.split("-").map(Number)
  return new Date(year, month - 1, day).toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  })
}

// Shapes a server order into a table row. The server stores the status in
// lowercase ("pending"), the table shows it capitalised ("Pending").
function toRow(order, index, all) {
  return {
    id: order._id,
    number: all.length - index,
    day: dayKey(order.createdAt),
    customer: order.user?.email ?? "Deleted user",
    foodCount: order.items.reduce((sum, item) => sum + item.quantity, 0),
    date: new Date(order.createdAt).toLocaleString(undefined, {
      dateStyle: "short",
      timeStyle: "short",
    }),
    total: order.totalPrice,
    address: order.address || "—",
    state: order.status.charAt(0).toUpperCase() + order.status.slice(1),
  }
}

export default function OrdersPage() {
  const [orders, setOrders] = useState(null)
  const [selected, setSelected] = useState([])
  const [bulkOpen, setBulkOpen] = useState(false)
  const [error, setError] = useState("")
  const [today, setToday] = useState(() => dayKey(new Date()))
  // The day being viewed. null means "follow today", so the page moves on to
  // the new day by itself after midnight.
  const [pickedDay, setPickedDay] = useState(null)

  async function reload() {
    try {
      const all = await getAllOrders()
      setOrders(all.map(toRow))
      setToday(dayKey(new Date()))
    } catch (error) {
      setError(adminErrorMessage(error))
    }
  }

  useEffect(() => {
    let cancelled = false

    function load() {
      getAllOrders()
        .then((all) => {
          if (cancelled) return
          setOrders(all.map(toRow))
          setToday(dayKey(new Date()))
        })
        .catch((error) => {
          if (!cancelled) setError(adminErrorMessage(error))
        })
    }

    load()
    const timer = setInterval(load, REFRESH_MS)
    return () => {
      cancelled = true
      clearInterval(timer)
    }
  }, [])

  if (!orders) {
    return error ? <p className="text-sm text-destructive">{error}</p> : null
  }

  const day = pickedDay ?? today
  const dayOrders = orders.filter((order) => order.day === day)
  const visibleIds = dayOrders.map((order) => order.id)
  const selectedHere = selected.filter((id) => visibleIds.includes(id))

  // Earlier days that have orders, newest first, for quick jumping back.
  const pastDays = [...new Set(orders.map((order) => order.day))]
    .filter((key) => key < today)
    .slice(0, 7)
  const countFor = (key) => orders.filter((order) => order.day === key).length

  function showDay(key) {
    setPickedDay(!key || key === today ? null : key)
    setSelected([])
  }

  function toggle(orderId) {
    setSelected((prev) =>
      prev.includes(orderId)
        ? prev.filter((id) => id !== orderId)
        : [...prev, orderId]
    )
  }

  function toggleAll() {
    setSelected(selectedHere.length === dayOrders.length ? [] : visibleIds)
  }

  async function changeState(orderIds, state) {
    setError("")
    // Show the change straight away, then save it.
    setOrders((prev) =>
      prev.map((order) => (orderIds.includes(order.id) ? { ...order, state } : order))
    )
    try {
      await updateOrderStatus({ orderIds, status: state.toLowerCase() })
    } catch (error) {
      setError(adminErrorMessage(error))
      reload()
    }
  }

  function applyBulk(state) {
    changeState(selectedHere, state)
    setSelected([])
    setBulkOpen(false)
  }

  return (
    <div className="rounded-xl bg-background p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold">Orders · {dayLabel(day, today)}</h1>
          <p className="text-sm text-muted-foreground">
            {dayOrders.length} {dayOrders.length === 1 ? "order" : "orders"}
            {day === today && " · updates every 30 seconds"}
          </p>
        </div>

        <Button
          type="button"
          size="lg"
          variant="secondary"
          disabled={selectedHere.length === 0}
          onClick={() => setBulkOpen(true)}
          className="h-10"
        >
          Change delivery state
        </Button>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Previous day"
          onClick={() => showDay(shiftDay(day, -1))}
        >
          <ChevronLeft className="size-4" />
        </Button>
        <input
          type="date"
          value={day}
          max={today}
          onChange={(event) => showDay(event.target.value)}
          aria-label="Show orders for date"
          className="h-8 rounded-lg border border-border bg-transparent px-2 text-sm"
        />
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Next day"
          disabled={day >= today}
          onClick={() => showDay(shiftDay(day, 1))}
        >
          <ChevronRight className="size-4" />
        </Button>

        <Button
          type="button"
          variant={day === today ? "default" : "outline"}
          onClick={() => showDay(null)}
        >
          Today ({countFor(today)})
        </Button>
        {pastDays.map((key) => (
          <Button
            key={key}
            type="button"
            variant={day === key ? "default" : "outline"}
            onClick={() => showDay(key)}
          >
            {dayLabel(key, today)} ({countFor(key)})
          </Button>
        ))}
      </div>

      {error && <p className="mb-4 text-sm text-destructive">{error}</p>}

      <OrdersTable
        orders={dayOrders}
        selected={selectedHere}
        onToggle={toggle}
        onToggleAll={toggleAll}
        onChangeState={changeState}
        emptyText={day === today ? "No orders yet today." : "No orders on this day."}
      />

      {bulkOpen && (
        <Modal
          title={`Change ${selectedHere.length} orders to`}
          onClose={() => setBulkOpen(false)}
        >
          <div className="flex flex-col gap-2">
            {states.map((state) => (
              <Button
                key={state}
                type="button"
                size="lg"
                variant="outline"
                className="h-10 w-full"
                onClick={() => applyBulk(state)}
              >
                {state}
              </Button>
            ))}
          </div>
        </Modal>
      )}
    </div>
  )
}
