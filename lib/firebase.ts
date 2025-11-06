// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app"
import { getAnalytics } from "firebase/analytics"
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword as firebaseSignInWithEmailAndPassword, createUserWithEmailAndPassword as firebaseCreateUserWithEmailAndPassword, signOut as firebaseSignOut, onAuthStateChanged as firebaseOnAuthStateChanged, User as FirebaseUser } from "firebase/auth"
import { getFirestore } from "firebase/firestore"
import { getDatabase } from "firebase/database"

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC6rLXVQ3LrCALxXYKaxfBMxq0wadb8IYE",
  authDomain: "esspark-5f452.firebaseapp.com",
  databaseURL: "https://esspark-5f452-default-rtdb.firebaseio.com",
  projectId: "esspark-5f452",
  storageBucket: "esspark-5f452.firebasestorage.app",
  messagingSenderId: "424621320367",
  appId: "1:424621320367:web:40931ad49df9fa13f2cc5a",
  measurementId: "G-WL4MJ52KE0"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Analytics (only on client side)
let analytics
if (typeof window !== "undefined") {
  analytics = getAnalytics(app)
}
export { analytics }

// Initialize Firebase Auth
export const auth = getAuth(app)

// Initialize Firestore
export const db = getFirestore(app)

// Initialize Realtime Database
export const rtdb = getDatabase(app)

// Google Auth Provider
export const googleProvider = new GoogleAuthProvider()

// Type definitions
export type User = {
  id: string
  email: string
} | null

// Helper function to convert Firebase User to our User type
const convertFirebaseUser = (user: FirebaseUser | null): User => {
  if (!user) return null
  return {
    id: user.uid,
    email: user.email || "",
  }
}

// Authentication functions
export const signInWithEmailAndPassword = async (email: string, password: string) => {
  const userCredential = await firebaseSignInWithEmailAndPassword(auth, email, password)
  return { user: convertFirebaseUser(userCredential.user) }
}

export const createUserWithEmailAndPassword = async (email: string, password: string) => {
  const userCredential = await firebaseCreateUserWithEmailAndPassword(auth, email, password)
  return { user: convertFirebaseUser(userCredential.user) }
}

export const signInWithGoogle = async () => {
  const result = await signInWithPopup(auth, googleProvider)
  return { user: convertFirebaseUser(result.user) }
}

export const signOut = async () => {
  await firebaseSignOut(auth)
}

export const onAuthStateChanged = (callback: (user: User) => void) => {
  return firebaseOnAuthStateChanged(auth, (firebaseUser) => {
    callback(convertFirebaseUser(firebaseUser))
  })
}
