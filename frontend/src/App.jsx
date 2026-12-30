
import { useEffect, useState } from "react";

import NavBar from "./sections/NavBar";
import Hero from "./components/home/Hero";
import Footer from "./sections/Footer";

function App() {
  // Get the saved theme when the application starts
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  // Apply theme globally
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);

    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  // Toggle between dark and light
  const toggleTheme = () => {
    setIsDark((prevTheme) => !prevTheme);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-900 dark:text-white">

      <NavBar
        isDark={isDark}
        toggleTheme={toggleTheme}
      />

      <main>
        <Hero />
      </main>

      <Footer />

    </div>
  );
}

export default App;
