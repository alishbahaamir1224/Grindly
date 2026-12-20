function Contact() {
  return (
    <div className="max-w-xl">
      <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Contact</h1>
      <p className="text-slate-600 mb-6">
        Questions or feedback about StudyDesk? Get in touch.
      </p>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm divide-y divide-slate-100">
        <div className="p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Email
          </p>
          <p className="font-semibold">student@example.com</p>
        </div>
        <div className="p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Phone
          </p>
          <p className="font-semibold">000-000-0000</p>
        </div>
      </div>
    </div>
  )
}

export default Contact
