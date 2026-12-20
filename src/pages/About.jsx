const stickers = [
  {
    big: 'Private',
    text: 'Every task is saved with your account, so only you can see it.',
    color: 'bg-lime text-ink',
    tilt: '-rotate-2',
  },
  {
    big: 'Fast',
    text: 'Add a task in one line. Tick it off with one click.',
    color: 'bg-sky text-ink',
    tilt: 'rotate-1',
  },
  {
    big: 'Simple',
    text: 'A title, a subject and a due date. Nothing else to learn.',
    color: 'bg-pink text-ink',
    tilt: '-rotate-1',
  },
]

const steps = [
  { n: '1', title: 'Sign up', text: 'Email and password, that is it.' },
  {
    n: '2',
    title: 'Add tasks',
    text: 'Give each one a subject and a due date.',
  },
  { n: '3', title: 'Tick them off', text: 'Watch your progress bar fill up.' },
]

const tech = [
  'React',
  'Vite',
  'react-router-dom',
  'Firebase Auth',
  'Firestore',
  'Tailwind',
]

function About() {
  return (
    <div className="flex flex-col gap-12">
      {/* Headline */}
      <section>
        <span className="inline-block bg-panel-2 border-2 border-line rounded-full px-3 py-1 text-xs font-bold text-lime mb-4">
          About Grindly
        </span>
        <h1 className="font-display text-5xl sm:text-6xl font-extrabold tracking-tight leading-[1.05] text-balance">
          A study planner that gets out of your way.
        </h1>
        <p className="text-muted text-lg mt-4 max-w-2xl">
          Add your assignments and revision tasks, give each one a subject and a
          due date, and tick them off as you finish. Your tasks are private to
          your account.
        </p>
      </section>

      {/* Three stickers */}
      <section className="grid gap-5 sm:grid-cols-3">
        {stickers.map((s) => (
          <div
            key={s.big}
            className={
              'rounded-2xl border-2 border-ink p-5 shadow-[5px_5px_0_var(--color-line)] ' +
              s.color +
              ' ' +
              s.tilt
            }
          >
            <p className="font-display text-4xl font-extrabold">{s.big}</p>
            <p className="font-semibold mt-2">{s.text}</p>
          </div>
        ))}
      </section>

      {/* How it works */}
      <section>
        <h2 className="font-display text-3xl font-extrabold mb-5">
          How it works
        </h2>
        <ol className="grid gap-4 sm:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="card p-5 flex gap-4 items-start">
              <span className="w-10 h-10 shrink-0 rounded-xl bg-lime text-ink grid place-items-center font-display font-extrabold text-lg -rotate-6">
                {s.n}
              </span>
              <div>
                <p className="font-display text-xl font-extrabold">{s.title}</p>
                <p className="text-muted text-sm mt-1">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Built with */}
      <section>
        <p className="text-sm font-bold text-muted mb-3">Built with</p>
        <ul className="flex flex-wrap gap-2">
          {tech.map((t) => (
            <li
              key={t}
              className="bg-panel-2 border-2 border-line rounded-full px-3.5 py-1 text-sm font-bold"
            >
              {t}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default About
