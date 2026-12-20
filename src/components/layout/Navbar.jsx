import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from '../../config/firebase'

// Style for the page links (highlighted when that page is open)
const linkClass = ({ isActive }) =>
  'px-3 py-1.5 rounded-lg text-sm font-medium transition ' +
  (isActive
    ? 'bg-indigo-100 text-indigo-700'
    : 'text-slate-600 hover:bg-slate-100')

function Navbar() {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  // Listen for login / logout changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
    })
    // Cleanup: stop listening when the Navbar is removed
    return () => unsubscribe()
  }, [])

  const handleLogout = async () => {
    try {
      await signOut(auth)
      navigate('/login')
    } catch (error) {
      console.error('Logout failed:', error.message)
    }
  }

  return (
    <nav className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 py-3 flex flex-wrap items-center gap-2">
        <Link to="/" className="flex items-center gap-2 mr-4">
          <span className="w-8 h-8 rounded-lg bg-linear-to-br from-indigo-500 to-violet-500 text-white grid place-items-center font-extrabold">
            S
          </span>
          <span className="font-extrabold text-slate-900">StudyDesk</span>
        </Link>

        <NavLink to="/" end className={linkClass}>
          Home
        </NavLink>
        <NavLink to="/about" className={linkClass}>
          About
        </NavLink>
        <NavLink to="/contact" className={linkClass}>
          Contact
        </NavLink>

        <div className="ml-auto flex items-center gap-2">
          {user ? (
            <button
              onClick={handleLogout}
              className="px-4 py-1.5 rounded-lg text-sm font-semibold bg-slate-900 text-white hover:bg-slate-700 transition"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="px-3 py-1.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="px-4 py-1.5 rounded-lg text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
