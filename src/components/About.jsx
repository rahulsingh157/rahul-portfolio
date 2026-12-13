import { motion } from "motion/react"
import {
  User,
  GraduationCap,
  Layers,
  Code2,
  MapPin,
  Target
} from "lucide-react"

import SectionHeading from "./SectionHeading"

function About() {

  const cardStyle = `
    rounded-2xl border
    border-zinc-200 dark:border-zinc-800
    bg-white/70 dark:bg-zinc-900/60
    backdrop-blur-md p-6
    hover:border-cyan-500/50
    transition-colors duration-300
  `

  return (
    <section id="about" className="py-2 px-6 sm:py-10 sm:px-10 lg:px-20">

      <div className="max-w-6xl mx-auto">

        <SectionHeading
          number="01"
          label="ABOUT ME"
          title="Beyond the code."
          description="A curious developer with a passion for technology, learning and problem-solving."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >

          {/* Introduction */}
          <div className={`${cardStyle} md:col-span-2`}>

            <User className="text-cyan-500 mb-5" size={28} />

            <h3 className="font-heading text-2xl font-bold">
              Who am I?
            </h3>

            <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              I'm Rahul Singh, a Computer Science undergraduate
              at ABES Engineering College. I enjoy building
              full-stack web applications and turning ideas
              into practical digital solutions.
            </p>

            <p className="mt-3 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              My interests include MERN stack development,
              data structures and algorithms, and exploring
              AI-powered applications.
            </p>

          </div>

          {/* Academic card */}
          <div className={cardStyle}>

            <GraduationCap
              className="text-violet-500 mb-5"
              size={30}
            />

            <p className="text-sm text-zinc-500">
              Academic CGPA
            </p>

            <h3 className="font-heading text-5xl font-bold text-cyan-500 mt-3">
              8.48
              <span className="text-lg text-zinc-500">
                /10
              </span>
            </h3>

            <p className="mt-4 font-medium">
              B.Tech CSE
            </p>

            <p className="text-sm text-zinc-500 mt-2">
              2024 - 2028
            </p>

          </div>

          {/* Projects card */}
          <div className={cardStyle}>

            <Layers className="text-cyan-500 mb-5" size={28} />

            <h3 className="font-heading text-5xl font-bold">
              04<span className="text-cyan-500">.</span>
            </h3>

            <p className="mt-3 text-zinc-500">
              Featured Projects
            </p>

          </div>

          {/* Development interests */}
          <div className={`${cardStyle} md:col-span-2`}>

            <Code2 className="text-violet-500 mb-5" size={28} />

            <h3 className="font-heading text-xl font-bold">
              What I work with
            </h3>

            <div className="flex flex-wrap gap-3 mt-5">

              {[
                "React.js",
                "JavaScript",
                "Node.js",
                "Express.js",
                "MongoDB",
                "C++",
                "Python",
                "Tailwind CSS"
              ].map((skill) => (

                <span
                  key={skill}
                  className="px-3 py-2 text-sm rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700"
                >
                  {skill}
                </span>

              ))}

            </div>

          </div>

          {/* Location */}
          <div className={cardStyle}>

            <MapPin className="text-cyan-500 mb-5" size={28} />

            <h3 className="font-heading text-xl font-bold">
              Based in India
            </h3>

            <p className="text-zinc-500 mt-2">
              Ghaziabad, Uttar Pradesh
            </p>

          </div>

          {/* Career goal */}
          <div className={`${cardStyle} md:col-span-2`}>

            <Target className="text-emerald-500 mb-5" size={28} />

            <h3 className="font-heading text-xl font-bold">
              Currently looking for
            </h3>

            <p className="mt-3 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Software development and full-stack internship
              opportunities where I can contribute, improve my
              technical skills and work on real-world applications.
            </p>

          </div>

        </motion.div>

      </div>

    </section>
  )
}

export default About