import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDCgOTgrTfZKyFYaLBuLuDcZC1cku2EJSM",
  authDomain: "expense-tracker-abhirag.firebaseapp.com",
  projectId: "expense-tracker-abhirag",
  storageBucket: "expense-tracker-abhirag.firebasestorage.app",
  messagingSenderId: "203727150161",
  appId: "1:203727150161:web:4dafdd666feb8dedffac70",
  measurementId: "G-MF6DZ7CTN9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services
export const auth = getAuth(app);
export const db = getFirestore(app);