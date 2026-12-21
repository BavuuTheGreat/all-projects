"use client"

import { Checkbox } from "@/components/ui/checkbox"

const states = ["Pending", "Delivered", "Cancelled"]

const stateStyles = {
  Pending: "border-border text-foreground",
  Delivered: "border-emerald-500 text-emerald-600",
  Cancelled: "border-red-500 text-red-600",
}

export function OrdersTable({ orders, selected, onToggle, onToggleAll, onChangeState, emptyText = "No orders yet." }) {
  const allChecked = orders.length > 0 && selected.length === orders.length

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[900px] text-sm">
        <thead>
          <tr className="border-b border-border text-left text-muted-foreground">
            <th className="w-10 px-4 py-3">
              <Checkbox checked={allChecked} onCheckedChange={onToggleAll} />
            </th>
            <th className="px-4 py-3 font-medium">№</th>
            <th className="px-4 py-3 font-medium">Customer</th>
            <th className="px-4 py-3 font-medium">Food</th>
            <th className="px-4 py-3 font-medium">Date</th>
            <th className="px-4 py-3 font-medium">Total</th>
            <th className="px-4 py-3 font-medium">Delivery Address</th>
            <th className="px-4 py-3 font-medium">Delivery state</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-b border-border hover:bg-muted/50">
              <td className="px-4 py-3">
                <Checkbox
                  checked={selected.includes(order.id)}
                  onCheckedChange={() => onToggle(order.id)}
                />
              </td>
              <td className="px-4 py-3">{order.number}</td>
              <td className="px-4 py-3">{order.customer}</td>
              <td className="px-4 py-3">{order.foodCount} foods</td>
              <td className="px-4 py-3">{order.date}</td>
              <td className="px-4 py-3">${order.total.toFixed(2)}</td>
              <td className="max-w-[240px] px-4 py-3 text-xs text-muted-foreground">
                {order.address}
              </td>
              <td className="px-4 py-3">
                <select
                  value={order.state}
                  onChange={(event) => onChangeState([order.id], event.target.value)}
                  aria-label={`Delivery state for order ${order.number}`}
                  className={`rounded-full border bg-transparent px-3 py-1 text-xs font-medium outline-none ${stateStyles[order.state]}`}
                >
                  {states.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {orders.length === 0 && (
        <p className="px-4 py-6 text-sm text-muted-foreground">{emptyText}</p>
      )}
    </div>
  )
}

export { states }
