
import { useState } from "react";
import {
  ShoppingCart,
  Search,
  User,
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-react";

import brandImage from "../../public/brandImage/3Bx-shopping_Logo.png";

function NavBar() {
  const [isDark, setIsDark] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [category, setCategory] = useState("all");

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b shadow-sm transition-colors duration-300 ${
        isDark
          ? "bg-slate-900 border-slate-700 text-white"
          : "bg-white border-slate-200 text-slate-800"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-8">

        {/* BRAND */}
        <a href="/" className="flex shrink-0 items-center">
          <img
            src={brandImage}
            alt="3Bx Shopping"
            className="h-12 w-auto object-contain sm:h-14"
          />
        </a>

        {/* DESKTOP SEARCH */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className={`hidden md:flex flex-1 max-w-xl items-center overflow-hidden rounded-xl border ${
            isDark
              ? "border-slate-600 bg-slate-800"
              : "border-slate-300 bg-slate-50"
          }`}
        >
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Select product category"
            className="h-11 max-w-36 border-r border-slate-300 bg-transparent px-2 text-sm outline-none"
          >
            <option value="all">All Categories</option>
            <option value="clothes">Clothes</option>
            <option value="cosmetics">Cosmetics</option>
            <option value="shoes">Shoes</option>
            <option value="foods">Foods</option>
            <option value="materials">Materials</option>
          </select>

          <input
            type="search"
            placeholder="Search products..."
            aria-label="Search products"
            className="h-11 min-w-0 flex-1 bg-transparent px-4 text-sm outline-none"
          />

          <button
            type="submit"
            aria-label="Search"
            className="h-11 bg-blue-600 px-5 text-white transition hover:bg-blue-700"
          >
            <Search size={20} />
          </button>
        </form>

        {/* DESKTOP ACTIONS */}
        <div className="hidden items-center gap-3 md:flex">

          {/* THEME TOGGLE */}
          <button
            onClick={() => setIsDark(!isDark)}
            aria-label="Toggle theme"
            className="rounded-lg p-2 transition hover:bg-slate-200/50"
          >
            {isDark ? <Sun size={21} /> : <Moon size={21} />}
          </button>

          {/* CART */}
          <a
            href="/cart"
            aria-label="Shopping cart"
            className="relative rounded-lg p-2 transition hover:bg-slate-200/50"
          >
            <ShoppingCart size={23} />
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-xs font-bold text-white">
              0
            </span>
          </a>

          {/* AUTHENTICATION */}
          <a
            href="/login"
            className="rounded-lg border border-blue-600 px-4 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
          >
            Login
          </a>

          <a
            href="/signup"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Sign Up
          </a>
        </div>

        {/* MOBILE ACTIONS */}
        <div className="flex items-center gap-3 md:hidden">

          <a href="/cart" aria-label="Shopping cart" className="relative p-2">
            <ShoppingCart size={22} />
            <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] text-white">
              0
            </span>
          </a>

          <button
            onClick={() => setIsDark(!isDark)}
            aria-label="Toggle theme"
            className="p-2"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            className="p-2"
          >
            {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* MOBILE SEARCH */}
      <div className="px-4 pb-3 md:hidden">
        <form
          onSubmit={(e) => e.preventDefault()}
          className={`flex items-center overflow-hidden rounded-lg border ${
            isDark
              ? "border-slate-600 bg-slate-800"
              : "border-slate-300 bg-slate-50"
          }`}
        >
          <input
            type="search"
            placeholder="Search products..."
            aria-label="Search products"
            className="h-10 min-w-0 flex-1 bg-transparent px-3 text-sm outline-none"
          />
          <button
            type="submit"
            aria-label="Search"
            className="h-10 bg-blue-600 px-4 text-white"
          >
            <Search size={19} />
          </button>
        </form>
      </div>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div
          className={`border-t px-4 py-4 md:hidden ${
            isDark ? "border-slate-700" : "border-slate-200"
          }`}
        >
          <div className="flex flex-col gap-3">
            <a href="/login" className="flex items-center gap-2 rounded-lg p-3 hover:bg-slate-500/10">
              <User size={19} />
              Login
            </a>

            <a
              href="/signup"
              className="rounded-lg bg-blue-600 px-4 py-3 text-center font-semibold text-white hover:bg-blue-700"
            >
              Create Account
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default NavBar;
