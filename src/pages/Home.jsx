import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
} from 'firebase/firestore'
import { auth, db } from '../config/firebase'
import TaskItem from '../components/TaskItem'

const SUBJECTS = ['Programming', 'Maths', 'Science', 'English', 'Other']

function Home() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [tasks, setTasks] = useState([])
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')

  // Form fields
  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState('Programming')
  const [dueDate, setDueDate] = useState('')

  const navigate = useNavigate()

  // Today as YYYY-MM-DD (same format as the date input), set once on load
  const [today] = useState(() => new Date().toLocaleDateString('en-CA'))
  const [todayLabel] = useState(() =>
    new Date().toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    }),
  )

  // Check login, then load only THIS user's tasks
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        // Not logged in: send to Sign In
        navigate('/login')
        return
      }
      setUser(currentUser)
      try {
        const q = query(
          collection(db, 'tasks'),
          where('uid', '==', currentUser.uid),
        )
        const snapshot = await getDocs(q)
        setTasks(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })))
      } catch (err) {
        setError('Could not load tasks: ' + err.message)
      }
      setLoading(false)
    })
    return () => unsubscribe()
  }, [navigate])

  // Add a new task
  const handleAdd = async (e) => {
    e.preventDefault()
    setError('')
    if (!title.trim()) return
    try {
      const newTask = {
        uid: user.uid, // who owns this task
        title: title.trim(),
        subject,
        dueDate,
        done: false,
        createdAt: Date.now(),
      }
      const docRef = await addDoc(collection(db, 'tasks'), newTask)
      setTasks((prev) => [...prev, { id: docRef.id, ...newTask }])
      setTitle('')
      setDueDate('')
    } catch (err) {
      setError('Could not add task: ' + err.message)
    }
  }

  // Tick / untick a task
  const handleToggle = async (task) => {
    setError('')
    try {
      await updateDoc(doc(db, 'tasks', task.id), { done: !task.done })
      setTasks((prev) =>
        prev.map((t) => (t.id === task.id ? { ...t, done: !t.done } : t)),
      )
    } catch (err) {
      setError('Could not update task: ' + err.message)
    }
  }

  // Delete a task
  const handleDelete = async (id) => {
    setError('')
    try {
      await deleteDoc(doc(db, 'tasks', id))
      setTasks((prev) => prev.filter((t) => t.id !== id))
    } catch (err) {
      setError('Could not delete task: ' + err.message)
    }
  }

  if (loading)
    return <p className="text-center text-muted">Loading your desk...</p>

  // Numbers for the summary tiles
  const doneCount = tasks.filter((t) => t.done).length
  const pendingCount = tasks.length - doneCount
  const percent =
    tasks.length === 0 ? 0 : Math.round((doneCount / tasks.length) * 100)

  // Filter, then sort: unfinished first, earliest due date first
  const visible = tasks
    .filter((t) => filter === 'all' || (filter === 'done' ? t.done : !t.done))
    .sort((a, b) => {
      if (a.done !== b.done) return a.done ? 1 : -1
      return (a.dueDate || '9999').localeCompare(b.dueDate || '9999')
    })

  // "Up next": the unfinished task with the nearest due date
  const upNext = tasks
    .filter((t) => !t.done)
    .sort((a, b) => (a.dueDate || '9999').localeCompare(b.dueDate || '9999'))[0]

  let upNextLabel = 'No due date'
  let upNextColor = 'text-muted'
  if (upNext && upNext.dueDate) {
    const date = new Date(upNext.dueDate + 'T00:00:00')
    upNextLabel =
      'Due ' +
      date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
    if (upNext.dueDate < today) {
      upNextLabel = 'Overdue'
      upNextColor = 'text-late'
    } else if (upNext.dueDate === today) {
      upNextLabel = 'Due today'
      upNextColor = 'text-amber-300'
    }
  }

  // Progress ring maths: the circle's length is 2 * PI * radius
  const ringLength = 2 * Math.PI * 52
  const ringFilled = (percent / 100) * ringLength

  const name = user.email.split('@')[0]

  return (
    <div className="flex flex-col gap-6">
      {/* Greeting */}
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-muted">
          {todayLabel}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold mt-1">
          Hi, <span className="text-lime">{name}</span>
        </h1>
      </div>

      {/* Bento tiles */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Progress ring */}
        <div className="card col-span-2 md:row-span-2 p-6 flex items-center gap-6">
          <div className="relative w-36 h-36 shrink-0">
            <svg
              viewBox="0 0 120 120"
              className="w-full h-full"
              aria-hidden="true"
            >
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                strokeWidth="10"
                className="stroke-line"
              />
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                strokeWidth="10"
                strokeLinecap="round"
                transform="rotate(-90 60 60)"
                strokeDasharray={ringFilled + ' ' + ringLength}
                className="stroke-lime transition-all duration-500"
                style={{ filter: 'drop-shadow(0 0 6px rgb(198 255 61 / 0.7))' }}
              />
            </svg>
            <div className="absolute inset-0 grid place-items-center">
              <p className="font-display text-3xl font-extrabold">{percent}%</p>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-lime">
              Progress
            </p>
            <p className="font-display text-xl font-bold mt-1">
              {tasks.length === 0
                ? 'Add a task to start grinding'
                : doneCount + ' of ' + tasks.length + ' tasks done'}
            </p>
          </div>
        </div>

        {/* Done count */}
        <div className="rounded-[1.25rem] border-2 border-done/40 bg-done/10 p-5">
          <p className="font-display text-4xl font-extrabold text-done">
            {doneCount}
          </p>
          <p className="text-sm font-semibold text-muted">Done</p>
        </div>

        {/* To do count */}
        <div className="rounded-[1.25rem] border-2 border-todo/40 bg-todo/10 p-5">
          <p className="font-display text-4xl font-extrabold text-todo">
            {pendingCount}
          </p>
          <p className="text-sm font-semibold text-muted">To do</p>
        </div>

        {/* Up next */}
        <div className="card col-span-2 p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-lime">
            Up next
          </p>
          {upNext ? (
            <>
              <p className="font-display text-xl font-bold mt-1 truncate">
                {upNext.title}
              </p>
              <p className={'text-sm font-bold ' + upNextColor}>
                {upNextLabel}
              </p>
            </>
          ) : (
            <p className="text-muted mt-1">You are all caught up.</p>
          )}
        </div>
      </div>

      {/* Add task form */}
      <form onSubmit={handleAdd} className="card p-5 flex flex-col gap-3">
        <h2 className="font-display text-xl font-bold">Add a task</h2>
        <input
          type="text"
          placeholder="What do you need to do?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="field"
        />
        <div className="flex flex-wrap gap-3">
          <div className="flex-1 min-w-40">
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              aria-label="Subject"
              className="field"
            >
              {SUBJECTS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div className="flex-1 min-w-40">
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              aria-label="Due date"
              className="field"
            />
          </div>
          <button type="submit" className="btn">
            Add
          </button>
        </div>
      </form>

      {error && (
        <p
          role="alert"
          className="bg-late/10 border-2 border-late/50 text-late text-sm font-semibold rounded-xl px-4 py-3"
        >
          {error}
        </p>
      )}

      {/* Filter tabs */}
      <div className="flex gap-2">
        {['all', 'todo', 'done'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={
              'border-2 rounded-full px-4 py-1.5 text-sm font-bold transition ' +
              (filter === f
                ? 'bg-lime border-lime text-ink'
                : 'border-line text-muted hover:text-text hover:border-muted')
            }
          >
            {f === 'all' ? 'All' : f === 'todo' ? 'To do' : 'Done'}
          </button>
        ))}
      </div>

      {/* Task list */}
      {visible.length === 0 ? (
        <div className="text-center py-12 rounded-[1.25rem] border-2 border-dashed border-line bg-panel/50">
          <svg
            viewBox="0 0 64 64"
            className="w-16 h-16 mx-auto mb-3 text-lime/70"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="14" y="10" width="36" height="46" rx="6" />
            <path d="M24 10v-2h16v2" />
            <path d="M23 32l6 6 12-12" />
          </svg>
          <p className="font-display text-lg font-bold">Nothing here yet</p>
          <p className="text-sm text-muted">Add your first task above.</p>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {visible.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              today={today}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}
    </div>
  )
}

export default Home
