import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const missing = Object.keys(firebaseConfig).filter((key) => !firebaseConfig[key])

if (missing.length > 0) {
  throw new Error(`Missing Firebase settings in .env.local: ${missing.join(', ')}`)
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)