import { useState } from "react";
import { auth } from "../firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";

export default function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signUp = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("User registered!");
    } catch (err) {
      alert(err.message);
    }
  };

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Logged in!");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    // This container centers the content using Flexbox
    <div className="flex items-center justify-center min-h-screen min-w-screen bg-gray-100 dark:bg-gray-900">
      <div className="w-full max-w-sm bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 space-y-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white text-center">Welcome</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
          Sign up or log in to track your expenses
        </p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:outline-none bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:outline-none bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
        />

        <div className="flex flex-col space-y-3">
          <button
            onClick={signUp}
            className="w-full bg-emerald-500 text-white py-2 rounded-lg hover:bg-emerald-600 transition"
          >
            Sign Up
          </button>
          <button
            onClick={login}
            className="w-full border border-emerald-500 text-emerald-500 py-2 rounded-lg hover:bg-emerald-50 transition dark:hover:bg-emerald-900"
          >
            Log In
          </button>
        </div>
      </div>
    </div>
  );
}