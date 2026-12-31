
import { useEffect, useState } from "react";
import {BrowserRouter,Routes,Route,} from "react-router-dom";
import Products from "./pages/Products";
import NavBar from "./sections/NavBar";
import Hero from "./components/home/Hero";
import Footer from "./sections/Footer";

import Login from "../src/layouts/login/Login";
import Signup from "../src/layouts/signup/SignUp";
import InfoPage from "../src/pages/Infopage";
function App() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prevTheme) => !prevTheme);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-900 dark:text-white">

        <NavBar
          isDark={isDark}
          toggleTheme={toggleTheme}
        />

        <main>
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/categories" element={<InfoPage />} />
            <Route path="/stores" element={<InfoPage />} />
            <Route path="/offers" element={<InfoPage />} />
            <Route path="/contact" element={<InfoPage />} />
            <Route path="/help" element={<InfoPage />} />
            <Route path="/shipping" element={<InfoPage />} />
            <Route path="/returns" element={<InfoPage />} />
            <Route path="/privacy" element={<InfoPage />} />
            <Route path="/products" element={<Products />} />
            <Route
              path="*"
              element={
                <div className="flex min-h-[60vh] items-center justify-center">
                  <div className="text-center">
                    <h1 className="text-4xl font-bold">404</h1>
                    <p className="mt-3 text-slate-500">
                      Page not found.
                    </p>
                  </div>
                </div>
              }
            />
          </Routes>
        </main>

        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;
