function Background() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
    >

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.06] dark:opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(#64748b 1px, transparent 1px),
            linear-gradient(90deg, #64748b 1px, transparent 1px)
          `,
          backgroundSize: "45px 45px",
        }}
      />

      {/* Cyan glow */}
      <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[120px]" />

      {/* Purple glow */}
      <div className="absolute bottom-0 -left-40 h-[400px] w-[400px] rounded-full bg-violet-500/10 blur-[120px]" />

    </div>
  )
}

export default Background