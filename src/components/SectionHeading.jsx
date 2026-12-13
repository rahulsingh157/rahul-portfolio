import { motion } from "motion/react"

function SectionHeading({ number, label, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-10"
    >
      <p className="font-code text-sm text-cyan-600 dark:text-cyan-400 mb-3">
        {number} / {label}
      </p>

      <h2 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight">
        {title}
      </h2>

      <p className="mt-4 text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
        {description}
      </p>
    </motion.div>
  )
}

export default SectionHeading