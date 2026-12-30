
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  ShoppingCart,
  Search,
  User,
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-react";

const categories = [
  { value: "all", label: "All Categories" },
  { value: "clothes", label: "Clothes" },
  { value: "cosmetics", label: "Cosmetics" },
  { value: "shoes", label: "Shoes" },
  { value: "foods", label: "Foods" },
  { value: "materials", label: "Materials" },
];

function CategorySelect({ isDark, category, setCategory, mobile = false }) {
  return (
    <select
      value={category}
      onChange={(e) => setCategory(e.target.value)}
      aria-label="Select product category"
      className={`h-11 shrink-0 cursor-pointer border-r px-2 text-sm outline-none
        ${
          isDark
            ? "border-slate-600 bg-slate-800 text-white"
            : "border-slate-300 bg-slate-50 text-slate-800"
        }
        ${mobile ? "w-[112px] text-xs" : "w-36"}
      `}
    >
      {categories.map((item) => (
        <option key={item.value} value={item.value}>
          {item.label}
        </option>
      ))}
    </select>
  );
}

function SearchForm({ isDark, category, setCategory, mobile = false }) {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className={`flex min-w-0 items-center overflow-hidden rounded-xl border
        ${
          isDark
            ? "border-slate-600 bg-slate-800"
            : "border-slate-300 bg-slate-50"
        }
        ${mobile ? "w-full" : "w-full max-w-xl"}
      `}
    >
      <CategorySelect
        isDark={isDark}
        category={category}
        setCategory={setCategory}
        mobile={mobile}
      />

      <input
        type="search"
        placeholder="Search products..."
        aria-label="Search products"
        className={`h-11 min-w-0 flex-1 bg-transparent px-2 text-sm outline-none sm:px-4 ${
          isDark
            ? "text-white placeholder:text-slate-400"
            : "text-slate-800 placeholder:text-slate-500"
        }`}
      />

      <button
        type="submit"
        aria-label="Search"
        className="flex h-11 shrink-0 items-center justify-center bg-yellow-600 px-3 text-white transition hover:bg-yellow-700 sm:px-5"
      >
        <Search size={19} />
      </button>
    </form>
  );
}

function NavBar({ isDark, toggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [category, setCategory] = useState("all");

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b shadow-sm transition-colors duration-300 ${
        isDark
          ? "border-slate-700 bg-slate-900 text-white"
          : "border-slate-200 bg-white text-slate-800"
      }`}
    >
      {/* MAIN NAVBAR */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-4 lg:px-8">

        {/* BRAND */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center"
        >
          <img
            src="/brandImage/3Bx-shopping_Logo.png"
            alt="3Bx Shopping"
            className="h-10 w-auto object-contain sm:h-14"
          />
        </Link>

        {/* DESKTOP SEARCH */}
        <div className="hidden min-w-0 flex-1 justify-center md:flex">
          <SearchForm
            isDark={isDark}
            category={category}
            setCategory={setCategory}
          />
        </div>

        {/* DESKTOP ACTIONS */}
        <div className="hidden shrink-0 items-center gap-3 md:flex">

          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`rounded-lg p-2 transition ${
              isDark ? "hover:bg-slate-700" : "hover:bg-slate-100"
            }`}
          >
            {isDark ? <Sun size={21} /> : <Moon size={21} />}
          </button>

          <Link
            to="/cart"
            aria-label="Shopping cart"
            className={`relative rounded-lg p-2 transition ${
              isDark ? "hover:bg-slate-700" : "hover:bg-slate-100"
            }`}
          >
            <ShoppingCart size={23} />
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-xs font-bold text-white">
              0
            </span>
          </Link>

          <Link
            to="/login"
            className="rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-600"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="rounded-lg bg-yellow-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-yellow-700"
          >
            Sign Up
          </Link>
        </div>

        {/* MOBILE ACTIONS */}
        <div className="flex shrink-0 items-center gap-1 md:hidden">

          <Link
            to="/cart"
            aria-label="Shopping cart"
            className="relative rounded-lg p-2"
          >
            <ShoppingCart size={21} />
            <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] text-white">
              0
            </span>
          </Link>

          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-lg p-2"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            className="rounded-lg p-2"
          >
            {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* MOBILE SEARCH */}
      <div className="px-3 pb-3 md:hidden">
        <SearchForm
          isDark={isDark}
          category={category}
          setCategory={setCategory}
          mobile
        />
      </div>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div
          className={`border-t px-4 py-4 md:hidden ${
            isDark ? "border-slate-700" : "border-slate-200"
          }`}
        >
          <div className="flex flex-col gap-3">

            <Link
              to="/login"
              onClick={closeMenu}
              className="flex items-center gap-2 rounded-lg p-3 transition hover:bg-slate-500/10"
            >
              <User size={19} />
              Login
            </Link>

            <Link
              to="/signup"
              onClick={closeMenu}
              className="rounded-lg bg-yellow-600 px-4 py-3 text-center font-semibold text-white transition hover:bg-yellow-700"
            >
              Create Account
            </Link>

          </div>
        </div>
      )}
    </header>
  );
}

export default NavBar;
