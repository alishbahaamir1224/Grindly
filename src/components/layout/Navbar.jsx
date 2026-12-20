import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from '../../config/firebase'
import Logo from '../Logo'

// Style for the page links (lime pill when that page is open)
const linkClass = ({ isActive }) =>
  'px-3.5 py-1.5 rounded-full text-sm font-bold transition ' +
  (isActive
    ? 'bg-lime text-ink'
    : 'text-muted hover:text-text hover:bg-panel-2')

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
    <nav className="sticky top-0 z-10 bg-ink/80 backdrop-blur border-b-2 border-line">
      <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center gap-2">
        <Link to="/" className="flex items-center gap-2 mr-4">
          <Logo className="w-9 h-9 -rotate-6" />
          <span className="font-display font-extrabold text-xl tracking-tight">
            grindly
          </span>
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
              className="px-4 py-1.5 rounded-full text-sm font-bold border-2 border-line text-text hover:border-late hover:text-late transition"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="px-3.5 py-1.5 rounded-full text-sm font-bold text-muted hover:text-text hover:bg-panel-2 transition"
              >
                Sign In
              </Link>
              <Link to="/signup" className="btn !py-1.5 text-sm">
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
