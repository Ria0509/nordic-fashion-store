import { useState } from "react";
import { useCartStore } from "../store/cartStore";
import { Link } from "react-router-dom";

export const Navbar = () => {
  const [search, setSearch] = useState("");
  
  const cartItems = useCartStore((state) => state.items);

  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <nav className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="text-xl font-bold tracking-tight">Nordic Fashion</div>

        {/* Search */}
        <div className="hidden w-1/2 md:block">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-full border px-4 py-2 outline-none focus:ring-2 focus:ring-slate-300"
          />
        </div>

        {/* Icons */}
        <div className="flex items-center gap-5 text-sm">
          <button className="hover:text-slate-600">❤️ Wishlist</button>

          <Link to="/cart" className="relative hover:text-slate-600">
            🛒 Cart
            {totalItems > 0 && (
              <span className="absolute -right-2 -top-2 rounded-full bg-red-500 px-2 text-xs text-white">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};