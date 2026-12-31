
import { Link } from "react-router-dom";
import { ShoppingBag, Search } from "lucide-react";

function Products() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-slate-50 px-4 py-16 dark:bg-slate-900">
      <div className="max-w-lg text-center">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-yellow-100 text-yellow-700">
          <ShoppingBag size={38} />
        </div>

        <h1 className="mt-6 text-3xl font-extrabold dark:text-white">
          Explore Products
        </h1>

        <p className="mt-4 leading-7 text-slate-500 dark:text-slate-400">
          Discover products from student suppliers across the 3Bx Shopping
          marketplace. Product listings will appear here as suppliers publish
          their products.
        </p>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/categories"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-600 px-6 py-3 font-bold text-white transition hover:bg-yellow-700"
          >
            <Search size={18} />
            Browse Categories
          </Link>

          <Link
            to="/signup?role=supplier"
            className="rounded-xl border border-slate-300 px-6 py-3 font-bold transition hover:border-yellow-600 dark:border-slate-600"
          >
            Become a Supplier
          </Link>
        </div>

      </div>
    </section>
  );
}

export default Products;
