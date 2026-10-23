"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutGrid, ClipboardList, LogOut } from "lucide-react"

import Logo from "../../../images/food-delivery-logo.png"

const links = [
  { href: "/admin", label: "Food menu", icon: LayoutGrid },
  { href: "/admin/orders", label: "Orders", icon: ClipboardList },
]

export function Sidebar({ adminEmail, onLogOut }) {
  const pathname = usePathname()

  return (
    <aside className="flex w-[280px] shrink-0 flex-col gap-6 bg-background px-4 py-6">
      <div className="flex items-center gap-2 px-2">
        <Image src={Logo} alt="NomNom" className="h-8 w-8 object-contain" />
        <div className="leading-tight">
          <p className="text-lg font-bold">
            Nom<span className="text-red-500">Nom</span>
          </p>
          <p className="text-xs text-muted-foreground">Swift delivery</p>
        </div>
      </div>

      <nav className="flex flex-col gap-2">
        {links.map((link) => {
          const Icon = link.icon
          const isActive = pathname === link.href

          return (
            <Link
              key={link.href}
              href={link.href}
              className={
                isActive
                  ? "flex items-center gap-2 rounded-full bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white"
                  : "flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
              }
            >
              <Icon className="h-4 w-4" />
              {link.label}
            </Link>
          )
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-2 border-t border-border px-2 pt-4">
        <p className="text-xs text-muted-foreground">Signed in as admin</p>
        <p className="truncate text-sm font-medium">{adminEmail}</p>
        <button
          type="button"
          onClick={onLogOut}
          className="mt-1 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <LogOut className="h-4 w-4" />
          Log out
        </button>
      </div>
    </aside>
  )
}
