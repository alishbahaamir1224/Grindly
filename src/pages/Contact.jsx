function Contact() {
  return (
    <div className="flex flex-col gap-8">
      <section>
        <span className="inline-block bg-panel-2 border-2 border-line rounded-full px-3 py-1 text-xs font-bold text-lime mb-4">
          Contact
        </span>
        <h1 className="font-display text-5xl sm:text-6xl font-extrabold tracking-tight leading-[1.05]">
          Got a question? Say hi.
        </h1>
        <p className="text-muted text-lg mt-4 max-w-xl">
          Feedback, bugs or ideas for Grindly. We read everything.
        </p>
      </section>

      <section className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border-2 border-ink bg-sky text-ink p-6 shadow-[5px_5px_0_var(--color-line)] -rotate-1">
          <p className="text-xs font-extrabold uppercase tracking-widest">
            Email
          </p>
          <p className="font-display text-2xl font-extrabold mt-2 break-all">
            student@example.com
          </p>
        </div>
        <div className="rounded-2xl border-2 border-ink bg-pink text-ink p-6 shadow-[5px_5px_0_var(--color-line)] rotate-1">
          <p className="text-xs font-extrabold uppercase tracking-widest">
            Phone
          </p>
          <p className="font-display text-2xl font-extrabold mt-2">
            000-000-0000
          </p>
        </div>
      </section>
    </div>
  )
}

export default Contact
