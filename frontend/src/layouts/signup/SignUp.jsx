
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ShoppingBag,
  User,
  Mail,
  LockKeyhole,
  Store,
  Send,
} from "lucide-react";

function Signup() {
  const [searchParams] = useSearchParams();

  const requestedRole = searchParams.get("role");

  const initialRole =
    requestedRole === "supplier" ? "supplier" : "customer";

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: initialRole,
    telegramUsername: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    // Backend registration will be connected here.
    console.log("Signup form:", formData);

    alert("Registration API will be connected in our backend stage.");
  };

  return (
    <section className="flex min-h-[75vh] items-center justify-center px-4 py-12">

      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8 dark:border-slate-700 dark:bg-slate-800">

        {/* HEADER */}
        <div className="mb-7 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-100 text-yellow-700">
            <ShoppingBag size={28} />
          </div>

          <h1 className="mt-5 text-3xl font-extrabold text-slate-900 dark:text-white">
            Create Account
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Join the 3Bx Shopping community.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* FULL NAME */}
          <div>
            <label
              htmlFor="fullName"
              className="mb-2 block text-sm font-semibold"
            >
              Full Name
            </label>

            <div className="relative">
              <User
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                id="fullName"
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                autoComplete="name"
                className="w-full rounded-xl border border-slate-300 bg-transparent py-3 pl-10 pr-4 outline-none focus:border-yellow-600 dark:border-slate-600"
              />
            </div>
          </div>

          {/* EMAIL */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold"
            >
              Email Address
            </label>

            <div className="relative">
              <Mail
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                autoComplete="email"
                className="w-full rounded-xl border border-slate-300 bg-transparent py-3 pl-10 pr-4 outline-none focus:border-yellow-600 dark:border-slate-600"
              />
            </div>
          </div>

          {/* ACCOUNT TYPE */}
          <div>
            <label
              htmlFor="role"
              className="mb-2 block text-sm font-semibold"
            >
              Account Type
            </label>

            <div className="grid grid-cols-2 gap-3">

              <button
                type="button"
                onClick={() =>
                  setFormData((prev) => ({
                    ...prev,
                    role: "customer",
                  }))
                }
                className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold transition ${
                  formData.role === "customer"
                    ? "border-yellow-600 bg-yellow-50 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"
                    : "border-slate-300 dark:border-slate-600"
                }`}
              >
                <ShoppingBag size={18} />
                Customer
              </button>

              <button
                type="button"
                onClick={() =>
                  setFormData((prev) => ({
                    ...prev,
                    role: "supplier",
                  }))
                }
                className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold transition ${
                  formData.role === "supplier"
                    ? "border-yellow-600 bg-yellow-50 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"
                    : "border-slate-300 dark:border-slate-600"
                }`}
              >
                <Store size={18} />
                Supplier
              </button>

            </div>
          </div>


          {/* TELEGRAM - SUPPLIER ONLY */}
          {formData.role === "supplier" && (
            <div>
              <label
                htmlFor="telegramUsername"
                className="mb-2 block text-sm font-semibold"
              >
                Telegram Username (Optional)
              </label>

              <div className="relative">
                <Send
                  size={19}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="telegramUsername"
                  type="text"
                  name="telegramUsername"
                  value={formData.telegramUsername}
                  onChange={handleChange}
                  placeholder="@your_username"
                  className="w-full rounded-xl border border-slate-300 bg-transparent py-3 pl-10 pr-4 outline-none focus:border-yellow-600 dark:border-slate-600"
                />
              </div>
            </div>
          )}

          {/* PASSWORD */}
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-semibold"
            >
              Password
            </label>

            <div className="relative">
              <LockKeyhole
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                id="password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                required
                minLength={8}
                autoComplete="new-password"
                className="w-full rounded-xl border border-slate-300 bg-transparent py-3 pl-10 pr-4 outline-none focus:border-yellow-600 dark:border-slate-600"
              />
            </div>
          </div>

          {/* CONFIRM PASSWORD */}
          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-2 block text-sm font-semibold"
            >
              Confirm Password
            </label>

            <div className="relative">
              <LockKeyhole
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                id="confirmPassword"
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                required
                minLength={8}
                autoComplete="new-password"
                className="w-full rounded-xl border border-slate-300 bg-transparent py-3 pl-10 pr-4 outline-none focus:border-yellow-600 dark:border-slate-600"
              />
            </div>
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="w-full rounded-xl bg-yellow-600 py-3 font-bold text-white transition hover:bg-yellow-700"
          >
            Create Account
          </button>

        </form>

        <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-bold text-yellow-600 hover:text-yellow-700"
          >
            Login
          </Link>
        </p>

      </div>
    </section>
  );
}

export default Signup;
