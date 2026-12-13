import { useState } from "react"
import { Menu, X, Sun, Moon } from "lucide-react"
import { motion } from "motion/react"

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
]

function Navbar({ darkMode, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-4 left-0 right-0 z-50 px-4"
    >

      <nav className="max-w-6xl mx-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl px-5 py-4 shadow-lg">

        <div className="flex items-center justify-between">

          {/* Logo */}
          <a
            href="#home"
            className="font-code text-xl font-bold"
          >
            rahul<span className="text-cyan-500">.dev</span>
          </a>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right side controls */}
          <div className="flex items-center gap-3">

            <button
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="p-2 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-800 transition"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <a
              href="#contact"
              className="hidden sm:block bg-cyan-400 text-zinc-950 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-cyan-300 transition"
            >
              Let's Talk
            </a>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>

          </div>
        </div>

        {/* Mobile navigation */}
        {menuOpen && (
          <div className="md:hidden flex flex-col gap-4 pt-5 mt-4 border-t border-zinc-200 dark:border-zinc-800">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm hover:text-cyan-500"
              >
                {link.name}
              </a>
            ))}
          </div>
        )}

      </nav>
    </motion.header>
  )
}

export default Navbar