// Sticker colour for each subject chip
const subjectColors = {
  Programming: 'bg-sky text-ink',
  Maths: 'bg-lime text-ink',
  Science: 'bg-violet text-ink',
  English: 'bg-pink text-ink',
  Other: 'bg-panel-2 text-text',
}

// Colours for each task state: to do (orange), done (green), overdue (red), due today (yellow)
const stateStyles = {
  todo: {
    label: 'TO DO',
    row: 'border-todo/40 bg-todo/10',
    bar: 'bg-todo',
    pill: 'bg-todo text-ink',
    due: 'text-muted',
    checkbox: 'accent-todo',
  },
  today: {
    label: 'DUE TODAY',
    row: 'border-amber-300/50 bg-amber-300/10',
    bar: 'bg-amber-300',
    pill: 'bg-amber-300 text-ink',
    due: 'text-amber-300 font-bold',
    checkbox: 'accent-amber-300',
  },
  overdue: {
    label: 'OVERDUE',
    row: 'border-late/50 bg-late/10',
    bar: 'bg-late',
    pill: 'bg-late text-ink',
    due: 'text-late font-bold',
    checkbox: 'accent-late',
  },
  done: {
    label: 'DONE',
    row: 'border-done/40 bg-done/10',
    bar: 'bg-done',
    pill: 'bg-done text-ink',
    due: 'text-muted',
    checkbox: 'accent-done',
  },
}

// Shows one task. The parent (Home) passes in the task and the two actions.
function TaskItem({ task, today, onToggle, onDelete }) {
  // Work out the due-date label and which state the task is in
  let dueText = 'No due date'
  let state = task.done ? 'done' : 'todo'

  if (task.dueDate) {
    const date = new Date(task.dueDate + 'T00:00:00')
    dueText =
      'Due ' +
      date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })

    if (!task.done && task.dueDate < today) {
      dueText = 'Overdue - ' + dueText.replace('Due ', '')
      state = 'overdue'
    } else if (!task.done && task.dueDate === today) {
      dueText = 'Due today'
      state = 'today'
    }
  }

  const style = stateStyles[state]

  return (
    <li
      className={
        'relative overflow-hidden flex items-center gap-3 rounded-2xl border-2 pl-6 pr-3 py-3 ' +
        style.row
      }
    >
      {/* Coloured bar on the left edge */}
      <span className={'absolute left-0 inset-y-0 w-2 ' + style.bar} />

      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task)}
        aria-label={'Mark "' + task.title + '" as done'}
        className={'w-6 h-6 cursor-pointer ' + style.checkbox}
      />

      <div className="flex-1 min-w-0">
        <p
          className={
            'font-bold truncate ' +
            (task.done ? 'line-through text-muted' : 'text-text')
          }
        >
          {task.title}
        </p>
        <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs">
          <span
            className={
              'px-2 py-0.5 rounded-full text-[10px] font-extrabold tracking-wider ' +
              style.pill
            }
          >
            {style.label}
          </span>
          <span
            className={
              '-rotate-2 border-2 border-ink px-2 py-0.5 rounded-md font-extrabold ' +
              (subjectColors[task.subject] || subjectColors.Other)
            }
          >
            {task.subject}
          </span>
          <span className={style.due}>{dueText}</span>
        </div>
      </div>

      <button
        onClick={() => onDelete(task.id)}
        aria-label={'Delete "' + task.title + '"'}
        className="text-sm font-semibold text-muted hover:text-late hover:bg-late/10 rounded-lg px-2 py-1 transition"
      >
        Delete
      </button>
    </li>
  )
}

export default TaskItem
