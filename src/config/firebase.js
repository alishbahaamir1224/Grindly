import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

// Firebase web app configuration (from the Firebase console)
const firebaseConfig = {
  apiKey: 'AIzaSyAbwXLl-9rG3zdJv-1eSE6E7ndNSwFxlUs',
  authDomain: 'grindly-20608.firebaseapp.com',
  projectId: 'grindly-20608',
  storageBucket: 'grindly-20608.firebasestorage.app',
  messagingSenderId: '537908532612',
  appId: '1:537908532612:web:1e9c82b957f6b46cbaf9d1',
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
// db: the Firestore database where each user's tasks are saved
export const db = getFirestore(app)
