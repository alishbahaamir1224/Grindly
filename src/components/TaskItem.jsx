// Colour for each subject chip
const subjectColors = {
  Programming: 'bg-indigo-100 text-indigo-700',
  Maths: 'bg-amber-100 text-amber-800',
  Science: 'bg-emerald-100 text-emerald-700',
  English: 'bg-rose-100 text-rose-700',
  Other: 'bg-slate-100 text-slate-700',
}

// Shows one task. The parent (Home) passes in the task and the two actions.
function TaskItem({ task, today, onToggle, onDelete }) {
  // Work out the due-date label and its colour
  let dueText = 'No due date'
  let dueColor = 'text-slate-500'

  if (task.dueDate) {
    const date = new Date(task.dueDate + 'T00:00:00')
    dueText =
      'Due ' +
      date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })

    if (task.done) {
      dueColor = 'text-slate-400'
    } else if (task.dueDate < today) {
      dueText = 'Overdue - ' + dueText.replace('Due ', '')
      dueColor = 'text-rose-600 font-semibold'
    } else if (task.dueDate === today) {
      dueText = 'Due today'
      dueColor = 'text-amber-600 font-semibold'
    }
  }

  return (
    <li className="flex items-center gap-3 bg-white border border-slate-200 rounded-xl px-4 py-3 shadow-sm">
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task)}
        aria-label={'Mark "' + task.title + '" as done'}
        className="w-5 h-5 accent-indigo-600 cursor-pointer"
      />

      <div className="flex-1 min-w-0">
        <p
          className={
            'font-semibold truncate ' +
            (task.done ? 'line-through text-slate-400' : 'text-slate-800')
          }
        >
          {task.title}
        </p>
        <div className="flex flex-wrap items-center gap-2 mt-1 text-xs">
          <span
            className={
              'px-2 py-0.5 rounded-full font-semibold ' +
              (subjectColors[task.subject] || subjectColors.Other)
            }
          >
            {task.subject}
          </span>
          <span className={dueColor}>{dueText}</span>
        </div>
      </div>

      <button
        onClick={() => onDelete(task.id)}
        aria-label={'Delete "' + task.title + '"'}
        className="text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg px-2 py-1 transition"
      >
        Delete
      </button>
    </li>
  )
}

export default TaskItem
