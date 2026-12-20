import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../config/firebase'

function Home() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser)
        setLoading(false)
      } else {
        // Not logged in: send to Sign In
        navigate('/login')
      }
    })
    return () => unsubscribe()
  }, [navigate])

  if (loading) return <p>Loading...</p>

  return (
    <div className="bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold mb-2">Home</h1>
      <p>Welcome, {user.email}! You are logged in.</p>
    </div>
  )
}

export default Home
