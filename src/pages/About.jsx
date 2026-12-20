const features = [
  {
    title: 'Your own account',
    text: 'Sign up with email and password. Firebase Authentication keeps your login safe.',
  },
  {
    title: 'Your own tasks',
    text: 'Every task is saved with your account id, so you only ever see your own.',
  },
  {
    title: 'Stay on track',
    text: 'Add a subject and due date, tick tasks off and watch your progress grow.',
  },
]

function About() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900">
          About StudyDesk
        </h1>
        <p className="text-slate-600 mt-2 max-w-2xl">
          StudyDesk is a small study planner. Add your assignments and revision
          tasks, give each one a subject and a due date, and tick them off as
          you finish. It is built with React, react-router-dom, Firebase
          Authentication and Firestore.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm"
          >
            <h2 className="font-bold text-slate-900 mb-1">{f.title}</h2>
            <p className="text-sm text-slate-600">{f.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default About
