import { useState, useEffect } from "react";
import { auth, db } from "../firebase";
import { signOut } from "firebase/auth";
import {
  collection,
  addDoc,
  query,
  where,
  onSnapshot,
  deleteDoc,
  doc,
} from "firebase/firestore";

export default function Dashboard() {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [expenses, setExpenses] = useState([]);

  // Add expense
  const addExpense = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "expenses"), {
        uid: auth.currentUser.uid,
        amount: Number(amount),
        category,
        createdAt: new Date(),
      });
      setAmount("");
      setCategory("");
    } catch (err) {
      alert(err.message);
    }
  };

  // Fetch expenses for logged-in user
  useEffect(() => {
    const q = query(
      collection(db, "expenses"),
      where("uid", "==", auth.currentUser.uid)
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      setExpenses(data);
    });

    return () => unsubscribe();
  }, []);

  // Delete expense
  const deleteExpense = async (id) => {
    try {
      await deleteDoc(doc(db, "expenses", id));
    } catch (err) {
      alert(err.message);
    }
  };

  // Logout
  const logout = async () => {
    await signOut(auth);
  };

  return (
    <div className="flex items-center justify-center min-h-screen min-w-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white">
      <div className="w-full max-w-lg bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 space-y-6">
        <h1 className="text-2xl font-bold text-center">Expense Dashboard</h1>

        {/* Add Expense Form - Corrected Layout */}
        <form onSubmit={addExpense} className="flex flex-col gap-4">
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Amount"
              className="w-1/2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:outline-none bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Category"
              className="w-1/2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:outline-none bg-white dark:bg-gray-700 text-gray-800 dark:text-white"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-emerald-500 text-white py-2 rounded-lg hover:bg-emerald-600 transition"
          >
            Add Expense
          </button>
        </form>

        {/* Expense List */}
        <ul className="space-y-3">
          {expenses.map((exp) => (
            <li
              key={exp.id}
              className="border border-gray-200 dark:border-gray-700 p-4 rounded-lg flex justify-between items-center bg-gray-50 dark:bg-gray-700"
            >
              <span className="truncate">
                {exp.amount} — {exp.category}
              </span>
              <button
                onClick={() => deleteExpense(exp.id)}
                className="bg-red-500 text-white px-2 py-1 rounded-lg hover:bg-red-600 transition text-sm flex-shrink-0"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        {/* Logout */}
        <button
          onClick={logout}
          className="w-full bg-gray-700 dark:bg-gray-600 text-white py-2 rounded-lg hover:bg-gray-800 dark:hover:bg-gray-700 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}  