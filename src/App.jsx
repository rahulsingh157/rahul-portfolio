import { useState, useEffect } from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Background from "./components/Background"
import About from "./components/About"

function App() {

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") !== "light"
  })

  useEffect(() => {

    document.documentElement.classList.toggle(
      "dark",
      darkMode
    )

    localStorage.setItem(
      "theme",
      darkMode ? "dark" : "light"
    )

  }, [darkMode])

  function toggleTheme() {
    setDarkMode((previousMode) => !previousMode)
  }

  return (
    <div className="relative isolate min-h-screen bg-zinc-50 text-zinc-950 dark:bg-zinc-950 dark:text-white transition-colors duration-300">

      <Background />

      <Navbar
        darkMode={darkMode}
        toggleTheme={toggleTheme}
      />

      <main>
        <Hero />
        <About />
      </main>

    </div>
  )
}

export default App