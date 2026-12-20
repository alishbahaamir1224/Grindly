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
    return <p className="text-center text-slate-500">Loading your desk...</p>

  // Numbers for the summary cards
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

  const name = user.email.split('@')[0]

  return (
    <div className="flex flex-col gap-6">
      {/* Greeting */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900">Hi, {name}</h1>
        <p className="text-slate-500">{todayLabel}</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <p className="text-3xl font-extrabold text-slate-900">
            {tasks.length}
          </p>
          <p className="text-sm text-slate-500">Total tasks</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <p className="text-3xl font-extrabold text-amber-500">
            {pendingCount}
          </p>
          <p className="text-sm text-slate-500">To do</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <p className="text-3xl font-extrabold text-emerald-600">
            {doneCount}
          </p>
          <p className="text-sm text-slate-500">Completed</p>
        </div>
      </div>

      {/* Progress bar */}
      <div>
        <div className="flex justify-between text-sm mb-1">
          <span className="font-semibold">Progress</span>
          <span className="text-slate-500">{percent}%</span>
        </div>
        <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-linear-to-r from-indigo-500 to-emerald-400 rounded-full transition-all"
            style={{ width: percent + '%' }}
          />
        </div>
      </div>

      {/* Add task form */}
      <form
        onSubmit={handleAdd}
        className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col gap-3"
      >
        <h2 className="font-bold">Add a task</h2>
        <input
          type="text"
          placeholder="What do you need to do?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <div className="flex flex-wrap gap-3">
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            aria-label="Subject"
            className="flex-1 min-w-36 border border-slate-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            aria-label="Due date"
            className="flex-1 min-w-36 border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            type="submit"
            className="bg-indigo-600 text-white font-semibold px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Add
          </button>
        </div>
      </form>

      {error && (
        <p className="bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-lg px-4 py-3">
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
              'px-4 py-1.5 rounded-full text-sm font-semibold transition ' +
              (filter === f
                ? 'bg-slate-900 text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100')
            }
          >
            {f === 'all' ? 'All' : f === 'todo' ? 'To do' : 'Done'}
          </button>
        ))}
      </div>

      {/* Task list */}
      {visible.length === 0 ? (
        <div className="text-center py-12 bg-white/60 rounded-2xl border border-dashed border-slate-300">
          <svg
            viewBox="0 0 64 64"
            className="w-16 h-16 mx-auto mb-3 text-indigo-300"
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
          <p className="font-semibold text-slate-700">Nothing here yet</p>
          <p className="text-sm text-slate-500">Add your first task above.</p>
        </div>
      ) : (
        <ul className="flex flex-col gap-2">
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
