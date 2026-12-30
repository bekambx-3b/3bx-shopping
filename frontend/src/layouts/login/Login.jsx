
import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, LockKeyhole, Mail } from "lucide-react";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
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

    // Backend authentication will be connected here.
    console.log("Login form:", formData);

    alert("Login API will be connected in our backend stage.");
  };

  return (
    <section className="flex min-h-[75vh] items-center justify-center px-4 py-12">

      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8 dark:border-slate-700 dark:bg-slate-800">

        <div className="mb-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-100 text-yellow-700">
            <ShoppingBag size={28} />
          </div>

          <h1 className="mt-5 text-3xl font-extrabold text-slate-900 dark:text-white">
            Welcome Back
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Login to your 3Bx Shopping account.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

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
                className="w-full rounded-xl border border-slate-300 bg-transparent py-3 pl-10 pr-4 outline-none transition focus:border-yellow-600 focus:ring-2 focus:ring-yellow-600/20 dark:border-slate-600"
              />
            </div>
          </div>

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
                placeholder="Enter your password"
                required
                autoComplete="current-password"
                className="w-full rounded-xl border border-slate-300 bg-transparent py-3 pl-10 pr-4 outline-none transition focus:border-yellow-600 focus:ring-2 focus:ring-yellow-600/20 dark:border-slate-600"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-yellow-600 py-3 font-bold text-white transition hover:bg-yellow-700"
          >
            Login
          </button>

        </form>

        <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="font-bold text-yellow-600 hover:text-yellow-700"
          >
            Create Account
          </Link>
        </p>

      </div>
    </section>
  );
}

export default Login;
