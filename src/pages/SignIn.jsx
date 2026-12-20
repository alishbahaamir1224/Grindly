import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signInWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth'
import { auth } from '../config/firebase'

function SignIn() {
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
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      )
      if (userCredential.user) {
        navigate('/')
      }
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-6 bg-white rounded-2xl border border-slate-200 shadow-lg p-8">
      <div className="w-12 h-12 rounded-xl bg-linear-to-br from-indigo-500 to-violet-500 text-white grid place-items-center text-xl font-extrabold mb-4">
        G
      </div>
      <h1 className="text-2xl font-extrabold text-slate-900">Welcome back</h1>
      <p className="text-slate-500 mb-6">Sign in to see your tasks.</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1 text-sm font-semibold">
          Email
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
            className="border border-slate-300 rounded-lg px-3 py-2 font-normal focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-semibold">
          Password
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
            className="border border-slate-300 rounded-lg px-3 py-2 font-normal focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </label>
        {error && (
          <p className="bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-lg px-3 py-2">
            {error}
          </p>
        )}
        <button
          type="submit"
          className="bg-indigo-600 text-white font-semibold py-2.5 rounded-lg hover:bg-indigo-700 transition"
        >
          Sign In
        </button>
      </form>

      <p className="text-sm text-slate-500 mt-5 text-center">
        New here?{' '}
        <Link
          to="/signup"
          className="text-indigo-600 font-semibold hover:underline"
        >
          Create an account
        </Link>
      </p>
    </div>
  )
}

export default SignIn
