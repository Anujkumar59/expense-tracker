"use client"

import { useState, useEffect } from "react"
import ExpenseForm from "@/components/expense-form"
import ExpenseDashboard from "@/components/expense-dashboard"
import ExpenseCharts from "@/components/expense-charts"
import ExportButtons from "@/components/export-buttons"
import "@/app/expense-tracker.css"

export interface Expense {
  id: string
  title: string
  amount: number
  category: "Food" | "Travel" | "Shopping" | "Bills" | "Other"
  date: string
  notes: string
}

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [darkMode, setDarkMode] = useState(false)

  // Load expenses from localStorage on mount
  useEffect(() => {
    const savedExpenses = localStorage.getItem("expenses")
    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses))
    }

    const savedTheme = localStorage.getItem("darkMode")
    if (savedTheme) {
      setDarkMode(savedTheme === "true")
    }
  }, [])

  // Save expenses to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses))
  }, [expenses])

  // Save theme preference
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode.toString())
    if (darkMode) {
      document.body.classList.add("dark-mode")
    } else {
      document.body.classList.remove("dark-mode")
    }
  }, [darkMode])

  const addExpense = (expense: Omit<Expense, "id">) => {
    const newExpense = {
      ...expense,
      id: Date.now().toString(),
    }
    setExpenses([newExpense, ...expenses])
  }

  const deleteExpense = (id: string) => {
    setExpenses(expenses.filter((expense) => expense.id !== id))
  }

  return (
    <div className="expense-tracker-container">
      <header className="expense-header">
        <div className="header-content">
          <h1 className="app-title">Smart Expense Tracker</h1>
          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)} aria-label="Toggle theme">
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>
      </header>

      <main className="expense-main">
        <div className="expense-grid">
          <section className="expense-section form-section">
            <h2 className="section-title">Add New Expense</h2>
            <ExpenseForm onAddExpense={addExpense} />
          </section>

          <section className="expense-section dashboard-section">
            <h2 className="section-title">Expense Dashboard</h2>
            <ExpenseDashboard expenses={expenses} onDeleteExpense={deleteExpense} />
          </section>

          <section className="expense-section charts-section">
            <h2 className="section-title">Expense Analytics</h2>
            <ExpenseCharts expenses={expenses} />
          </section>

          <section className="expense-section export-section">
            <h2 className="section-title">Export Data</h2>
            <ExportButtons expenses={expenses} />
          </section>
        </div>
      </main>
    </div>
  )
}
