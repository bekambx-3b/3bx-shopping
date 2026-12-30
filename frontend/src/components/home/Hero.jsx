
import { ArrowRight, Store, ShoppingBag, Truck } from "lucide-react";

function Hero() {
  return (
    <section className="overflow-hidden bg-slate-50 dark:bg-slate-900">

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24 lg:px-8">

        {/* LEFT CONTENT */}
        <div className="text-center md:text-left">

          <span className="inline-flex items-center gap-2 rounded-full bg-yellow-100 px-4 py-2 text-sm font-semibold text-yellow-800">
            <ShoppingBag size={16} />
            Welcome to 3Bx Shopping
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            Discover Products.
            <span className="block text-yellow-600">
              Shop Smarter.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg md:mx-0 dark:text-slate-300">
            Explore products from different suppliers, discover great deals,
            and enjoy a smarter shopping experience with 3Bx Shopping.
          </p>


          {/* ACTION BUTTONS */}
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row md:justify-start">

            <a
              href="/products"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-600 px-7 py-3.5 font-bold text-white shadow-lg shadow-yellow-600/20 transition hover:-translate-y-1 hover:bg-yellow-700"
            >
              Explore Products
              <ArrowRight size={19} />
            </a>

            <a
              href="/signup?role=supplier"
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-slate-300 px-7 py-3.5 font-bold text-slate-800 transition hover:border-yellow-600 hover:text-yellow-700 dark:border-slate-600 dark:text-white dark:hover:border-yellow-500 dark:hover:text-yellow-400"
            >
              <Store size={19} />
              Become a Supplier
            </a>

          </div>

          {/* TRUST BENEFITS */}
          <div className="mt-12 grid grid-cols-1 gap-5 border-t border-slate-200 pt-7 sm:grid-cols-3 dark:border-slate-700">

            <div className="flex items-center justify-center gap-3 md:justify-start">
              <ShoppingBag className="shrink-0 text-yellow-600" size={23} />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Multiple Products
              </span>
            </div>

            <div className="flex items-center justify-center gap-3 md:justify-start">
              <Store className="shrink-0 text-yellow-600" size={23} />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Multiple Suppliers
              </span>
            </div>

            <div className="flex items-center justify-center gap-3 md:justify-start">
              <Truck className="shrink-0 text-yellow-600" size={23} />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Easy Shopping
              </span>
            </div>

          </div>
        </div>

        {/* RIGHT VISUAL */}
        <div className="relative mx-auto w-full max-w-lg">

          <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-yellow-200/60 blur-3xl dark:bg-yellow-600/20" />

          <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-blue-200/60 blur-3xl dark:bg-blue-600/20" />

          <div className="relative rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-300/40 sm:p-8 dark:border-slate-700 dark:bg-slate-800 dark:shadow-black/20">

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Your marketplace
                </p>
                <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                  Explore 3Bx
                </h2>
              </div>

              <div className="rounded-xl bg-yellow-100 p-3 text-yellow-700">
                <ShoppingBag size={25} />
              </div>
            </div>

            {/* PRODUCT VISUAL CARDS */}
            <div className="mt-7 grid grid-cols-2 gap-4">

              <div className="rounded-2xl bg-blue-50 p-4 dark:bg-slate-700">
                <div className="flex h-28 items-center justify-center rounded-xl bg-white text-5xl dark:bg-slate-600">
              <img src="/Interface_image/shoeses.webp" alt="" />
                </div>
                <p className="mt-3 font-bold text-slate-800 dark:text-white">
                  Shoes
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-300">
                  Discover products
                </p>
              </div>

              <div className="rounded-2xl bg-yellow-50 p-4 dark:bg-slate-700">
                <div className="flex h-28 items-center justify-center rounded-xl bg-white text-5xl dark:bg-slate-600">
                <img src="/Interface_image/fashion2.jfif"/>
                </div>
                <p className="mt-3 font-bold text-slate-800 dark:text-white">
                  Fashion
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-300">
                  Find your style
                </p>
              </div>

              <div className="rounded-2xl bg-yellow-50 p-4 dark:bg-slate-700">
                <div className="flex h-28 items-center justify-center rounded-xl bg-white text-5xl dark:bg-slate-600">
                  <img src="/Interface_image/cosmetics.jpg" alt="" />
                </div>
                <p className="mt-3 font-bold text-slate-800 dark:text-white">
                  Cosmetics
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-300">
                  Explore collections
                </p>
              </div>

              <div className="rounded-2xl bg-blue-50 p-4 dark:bg-slate-700">
                <div className="flex h-28 items-center justify-center rounded-xl bg-white text-5xl dark:bg-slate-600">
                <img src='/Interface_image/accessories.jfif'/>
                </div>
                <p className="mt-3 font-bold text-slate-800 dark:text-white">
                  Accessories
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-300">
                  More to discover
                </p>
              </div>

            </div>

            <div className="mt-5 flex items-center gap-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-700">
              <div className="rounded-lg bg-green-100 p-2 text-green-700">
                <Store size={21} />
              </div>

              <div>
                <p className="font-bold text-slate-800 dark:text-white">
                  Have products to sell?
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-300">
                  Join the 3Bx supplier community.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
