import Image from "next/image"
import Link from "next/link"
import { Clock, Mail, MapPin, Phone } from "lucide-react"

import Logo from "../../images/food-delivery-logo.png"

// Placeholder contact details: replace with the restaurant's real ones.
const CONTACT = {
  phone: "+1 (555) 010-0100",
  email: "hello@nomnom.example",
  address: "123 Main Street",
  hours: "Every day, 10:00–22:00",
}

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/#menu", label: "Menu" },
  { href: "/login", label: "Log in" },
  { href: "/signup", label: "Sign up" },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-auto bg-neutral-950 text-neutral-300">
      <div className="bg-[#f05a46] py-3 text-center font-display text-2xl tracking-wide text-white uppercase sm:text-3xl">
        Fresh fast delivered! · Say cheese!
      </div>

      <div className="grid gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-[88px]">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <Image src={Logo} alt="" className="h-8 w-8 object-contain" />
            <div className="leading-tight">
              <p className="text-lg font-bold text-white">
                Nom<span className="text-red-500">Nom</span>
              </p>
              <p className="text-xs text-neutral-400">Swift delivery</p>
            </div>
          </div>
          <p className="text-sm text-neutral-400">
            Your favourite dishes, cooked fresh and brought to your door.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-2">
          <p className="mb-1 text-sm font-semibold text-white uppercase">NomNom</p>
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm hover:text-red-500">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-2 text-sm">
          <p className="mb-1 font-semibold text-white uppercase">Contact</p>
          <a href={`tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`} className="flex items-center gap-2 hover:text-red-500">
            <Phone className="size-4 text-red-500" aria-hidden="true" />
            {CONTACT.phone}
          </a>
          <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 hover:text-red-500">
            <Mail className="size-4 text-red-500" aria-hidden="true" />
            {CONTACT.email}
          </a>
          <p className="flex items-center gap-2">
            <MapPin className="size-4 text-red-500" aria-hidden="true" />
            {CONTACT.address}
          </p>
        </div>

        <div className="flex flex-col gap-2 text-sm">
          <p className="mb-1 font-semibold text-white uppercase">Opening hours</p>
          <p className="flex items-center gap-2">
            <Clock className="size-4 text-red-500" aria-hidden="true" />
            {CONTACT.hours}
          </p>
        </div>
      </div>

      <div className="border-t border-neutral-800 px-6 py-5 text-xs text-neutral-500 lg:px-[88px]">
        © {year} NomNom. All rights reserved.
      </div>
    </footer>
  )
}
