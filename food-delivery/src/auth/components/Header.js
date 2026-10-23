"use client";

import { useEffect, useState } from "react";
import { MapPin, ChevronRight, ShoppingCart, User } from "lucide-react";
import Image from "next/image";
import Logo from "../../images/food-delivery-logo.png";
import { loadCart, CART_CHANGED_EVENT } from "@/lib/cart-store";
import CartPanel from "./CartPanel";

export default function Header() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  // localStorage only exists in the browser, so read it after mounting
  // and refresh whenever the cart changes (here or in another tab).
  useEffect(() => {
    function refresh() {
      setCart(loadCart());
    }

    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener(CART_CHANGED_EVENT, refresh);

    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener(CART_CHANGED_EVENT, refresh);
    };
  }, []);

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
            <p className="text-xs text-white-400">Swift delivery</p>
          </div>
        </div>

        
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm">
            <MapPin className="h-4 w-4 text-red-500" />
            <span className="text-neutral-500">Delivery address:</span>
            <span className="text-red-500">Add Location</span>
            <ChevronRight className="h-4 w-4 text-neutral-400" />
          </button>

          <div className="relative">
            <button
              type="button"
              aria-label="Open cart"
              onClick={() => setCartOpen((open) => !open)}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white"
            >
              <ShoppingCart className="h-5 w-5 text-neutral-900" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-semibold text-white">
                  {itemCount}
                </span>
              )}
            </button>

            {cartOpen && <CartPanel cart={cart} onClose={() => setCartOpen(false)} />}
          </div>

          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500">
            <User className="h-5 w-5 text-white" />
          </button>
        </div>

      </div>
    </header>
  );
}