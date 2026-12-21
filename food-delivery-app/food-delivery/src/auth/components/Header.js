"use client";

import { useEffect, useState } from "react";
import { MapPin, ChevronRight, ShoppingCart, User } from "lucide-react";
import Image from "next/image";
import Logo from "../../images/food-delivery-logo.png";
import { loadCart, loadAddress, CART_CHANGED_EVENT } from "@/lib/cart-store";
import { getUser, SESSION_CHANGED_EVENT } from "@/lib/session";
import CartPanel from "./CartPanel";
import AddressPanel from "./AddressPanel";
import UserPanel from "./UserPanel";

export default function Header() {
  const [cart, setCart] = useState([]);
  const [address, setAddress] = useState("");
  const [user, setUser] = useState(null);
  // Which panel is open: "cart", "address", "user" or null.
  const [panel, setPanel] = useState(null);

  // localStorage only exists in the browser, so read it after mounting
  // and refresh whenever the cart, address or login changes (here or in another tab).
  useEffect(() => {
    function refresh() {
      setCart(loadCart());
      setAddress(loadAddress());
      setUser(getUser());
    }

    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener(CART_CHANGED_EVENT, refresh);
    window.addEventListener(SESSION_CHANGED_EVENT, refresh);

    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener(CART_CHANGED_EVENT, refresh);
      window.removeEventListener(SESSION_CHANGED_EVENT, refresh);
    };
  }, []);

  function toggle(name) {
    setPanel((open) => (open === name ? null : name));
  }

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="w-full bg-neutral-900 text-white">
      <div className="flex h-[68px] items-center justify-between px-6 lg:px-[88px]">

       
        <div className="flex items-center gap-2">
          <Image src={Logo} alt="NomNom" className="h-8 w-8 object-contain" />
          <div className="leading-tight">
            <p className="text-lg font-bold">
              Nom<span className="text-red-500">Nom</span>
            </p>
            <p className="text-xs text-neutral-400">Swift delivery</p>
          </div>
        </div>

        
        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              type="button"
              onClick={() => toggle("address")}
              className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm"
            >
              <MapPin className="h-4 w-4 text-red-500" />
              <span className="hidden text-neutral-500 sm:inline">Delivery address:</span>
              <span className="max-w-[160px] truncate text-red-500">{address || "Add Location"}</span>
              <ChevronRight className="h-4 w-4 text-neutral-400" />
            </button>

            {panel === "address" && <AddressPanel address={address} onClose={() => setPanel(null)} />}
          </div>

          <div className="relative">
            <button
              type="button"
              aria-label="Open cart"
              onClick={() => toggle("cart")}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white"
            >
              <ShoppingCart className="h-5 w-5 text-neutral-900" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-semibold text-white">
                  {itemCount}
                </span>
              )}
            </button>

            {panel === "cart" && <CartPanel cart={cart} onClose={() => setPanel(null)} />}
          </div>

          <div className="relative">
            <button
              type="button"
              aria-label="Account"
              onClick={() => toggle("user")}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500"
            >
              <User className="h-5 w-5 text-white" />
            </button>

            {panel === "user" && <UserPanel user={user} onClose={() => setPanel(null)} />}
          </div>
        </div>

      </div>
    </header>
  );
}