"use client"

import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import { getAllOrders, updateOrderStatus } from "@/app/_api/api"

import { Modal } from "../components/modal"
import { OrdersTable, states } from "../features/orders-table"
import { adminErrorMessage } from "../lib/admin-store"

// Shapes a server order into a table row. The server stores the status in
// lowercase ("pending"), the table shows it capitalised ("Pending").
function toRow(order, index, all) {
  return {
    id: order._id,
    number: all.length - index,
    customer: order.user?.email ?? "Deleted user",
    foodCount: order.items.reduce((sum, item) => sum + item.quantity, 0),
    date: new Date(order.createdAt).toLocaleDateString(),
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

  async function reload() {
    try {
      const all = await getAllOrders()
      setOrders(all.map(toRow))
    } catch (error) {
      setError(adminErrorMessage(error))
    }
  }

  useEffect(() => {
    getAllOrders()
      .then((all) => setOrders(all.map(toRow)))
      .catch((error) => setError(adminErrorMessage(error)))
  }, [])

  if (!orders) {
    return error ? <p className="text-sm text-destructive">{error}</p> : null
  }

  function toggle(orderId) {
    setSelected((prev) =>
      prev.includes(orderId)
        ? prev.filter((id) => id !== orderId)
        : [...prev, orderId]
    )
  }

  function toggleAll() {
    setSelected((prev) =>
      prev.length === orders.length ? [] : orders.map((order) => order.id)
    )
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
    changeState(selected, state)
    setSelected([])
    setBulkOpen(false)
  }

  return (
    <div className="rounded-xl bg-background p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold">Orders</h1>
          <p className="text-sm text-muted-foreground">{orders.length} items</p>
        </div>

        <Button
          type="button"
          size="lg"
          variant="secondary"
          disabled={selected.length === 0}
          onClick={() => setBulkOpen(true)}
          className="h-10"
        >
          Change delivery state
        </Button>
      </div>

      {error && <p className="mb-4 text-sm text-destructive">{error}</p>}

      <OrdersTable
        orders={orders}
        selected={selected}
        onToggle={toggle}
        onToggleAll={toggleAll}
        onChangeState={changeState}
      />

      {bulkOpen && (
        <Modal
          title={`Change ${selected.length} orders to`}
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
