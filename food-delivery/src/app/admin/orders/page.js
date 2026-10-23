"use client"

import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"

import { Modal } from "../components/modal"
import { OrdersTable, states } from "../features/orders-table"
import { loadData, saveData } from "../lib/admin-store"

export default function OrdersPage() {
  const [data, setData] = useState(null)
  const [selected, setSelected] = useState([])
  const [bulkOpen, setBulkOpen] = useState(false)

  useEffect(() => {
    setData(loadData())
  }, [])

  if (!data) {
    return null
  }

  const orders = data.orders

  function update(next) {
    setData(next)
    saveData(next)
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

  function changeState(orderIds, state) {
    update({
      ...data,
      orders: orders.map((order) =>
        orderIds.includes(order.id) ? { ...order, state } : order
      ),
    })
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
