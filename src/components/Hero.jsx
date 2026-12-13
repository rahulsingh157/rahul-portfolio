import { motion } from "motion/react"
import {
  ArrowUpRight,
  Download,
  GitBranch,
  Code2,
} from "lucide-react"

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-32 pb-16 px-6"
    >

      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-14 items-center">

        {/* Left section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >

          {/* Availability status */}
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 mb-7">

            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>

            <span className="text-emerald-600 dark:text-emerald-400 text-xs font-medium">
              Open to internship opportunities
            </span>

          </div>

          <p className="font-code text-cyan-600 dark:text-cyan-400 mb-4">
            Hello World! I'm
          </p>

          <h1 className="font-heading text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight">
            Rahul Singh<span className="text-cyan-500">.</span>
          </h1>

          <h2 className="font-heading text-3xl sm:text-4xl font-bold mt-5 leading-tight">
            I build
            <span className="block bg-gradient-to-r from-cyan-500 to-violet-500 bg-clip-text text-transparent">
              digital experiences.
            </span>
          </h2>

          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mt-6 max-w-xl">
            MERN Stack Developer and Computer Science undergraduate
            passionate about building responsive web applications,
            solving problems with code, and exploring AI-powered
            solutions.
          </p>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-4 mt-8">

            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-cyan-400 text-zinc-950 px-6 py-3 rounded-xl font-semibold hover:bg-cyan-300 transition"
            >
              Explore My Work
              <ArrowUpRight size={19} />
            </a>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 border border-zinc-300 dark:border-zinc-700 px-6 py-3 rounded-xl font-medium hover:border-cyan-500 transition"
            >
              <Download size={18} />
              Resume
            </a>

          </div>

          {/* Social links */}
          <div className="flex items-center gap-5 mt-8">

            <a
              href="https://github.com/rahulsingh157"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-zinc-500 hover:text-cyan-500 transition"
            >
              <GitBranch size={23} />
            </a>

            <span className="text-sm text-zinc-500">
              Ghaziabad, India
            </span>

          </div>

        </motion.div>

        {/* Right section: developer code card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >

          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-violet-500/20 blur-xl rounded-3xl" />

          <div className="relative bg-[#111116] border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">

            {/* Code editor header */}
            <div className="flex items-center gap-2 border-b border-zinc-800 px-5 py-4">

              <span className="h-3 w-3 rounded-full bg-red-500" />
              <span className="h-3 w-3 rounded-full bg-yellow-500" />
              <span className="h-3 w-3 rounded-full bg-green-500" />

              <span className="ml-3 font-code text-xs text-zinc-400">
                developer.js
              </span>

              <Code2 size={17} className="ml-auto text-zinc-500" />

            </div>

            {/* Code content */}
            <div className="p-5 sm:p-7 font-code text-xs sm:text-sm leading-8 text-zinc-300 overflow-x-auto">

              <p>
                <span className="text-violet-400">const </span>
                <span className="text-cyan-400">developer </span>
                = {"{"}
              </p>

              <p className="pl-5">
                name: <span className="text-emerald-400">"Rahul Singh"</span>,
              </p>

              <p className="pl-5">
                role: <span className="text-emerald-400">"Full Stack Developer"</span>,
              </p>

              <p className="pl-5">
                education: <span className="text-emerald-400">"B.Tech CSE"</span>,
              </p>

              <p className="pl-5">
                cgpa: <span className="text-orange-400">8.48</span>,
              </p>

              <p className="pl-5">skills: [</p>

              <p className="pl-10 text-emerald-400">
                "React", "Node.js",
              </p>

              <p className="pl-10 text-emerald-400">
                "Express", "MongoDB",
              </p>

              <p className="pl-10 text-emerald-400">
                "JavaScript", "C++"
              </p>

              <p className="pl-5">],</p>

              <p className="pl-5">
                availableForWork: <span className="text-orange-400">true</span>
              </p>

              <p>{"}"};</p>

              <p className="text-zinc-500 mt-4">
                // Always learning. Always building.
              </p>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  )
}

export default Hero