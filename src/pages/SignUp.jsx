import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
} from 'firebase/auth'
import { auth } from '../config/firebase'
import Logo from '../components/Logo'

function SignUp() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  // If already logged in, go to Home
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) navigate('/')
    })
    return () => unsubscribe()
  }, [navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await createUserWithEmailAndPassword(auth, email, password)
      navigate('/')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="relative max-w-md mx-auto mt-8">
      {/* decorative glow behind the card */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 -z-10 rounded-full bg-violet/20 blur-3xl"
      />

      <div className="card p-8 relative">
        <span
          aria-hidden="true"
          className="absolute -top-3 -right-3 rotate-6 bg-pink text-ink text-xs font-extrabold px-3 py-1 rounded-full border-2 border-ink shadow-[2px_2px_0_var(--color-ink)]"
        >
          study mode on
        </span>

        <Logo className="w-14 h-14 -rotate-6 mb-5" />
        <h1 className="font-display text-3xl font-extrabold tracking-tight">
          Create your account
        </h1>
        <p className="text-muted mt-1 mb-6">Start grinding smarter.</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-sm font-bold">
            Email
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="field font-normal"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-bold">
            Password
            <input
              type="password"
              placeholder="Password (min 6 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="new-password"
              className="field font-normal"
            />
          </label>
          {error && (
            <p
              role="alert"
              className="bg-late/10 border-2 border-late text-late text-sm font-semibold rounded-xl px-3 py-2"
            >
              {error}
            </p>
          )}
          <button type="submit" className="btn mt-1 py-3">
            Sign Up
          </button>
        </form>

        <p className="text-sm text-muted mt-6 text-center">
          Already have an account?{' '}
          <Link
            to="/login"
            className="text-lime font-bold underline decoration-2 underline-offset-4 hover:text-text"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  )
}

export default SignUp
