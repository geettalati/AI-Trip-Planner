// Firebase core
import { initializeApp } from "firebase/app";

// Firebase services you actually use
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC0jbrmNUWzvdDYnjNN_cKyvAthV0uOWJY",
  authDomain: "ai-trip-planner-28d7f.firebaseapp.com",
  projectId: "ai-trip-planner-28d7f",
  storageBucket: "ai-trip-planner-28d7f.firebasestorage.app",
  messagingSenderId: "18887666878",
  appId: "1:18887666878:web:d99926bb550660ef4242ef",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ EXPORT THESE (THIS FIXES YOUR ERROR)
export const auth = getAuth(app);
export const db = getFirestore(app);

// Default export (optional but safe)
export default app;
