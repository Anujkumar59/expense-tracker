"use client"

import { useState, useMemo } from "react"
import type { Expense } from "@/app/page"

interface ExpenseDashboardProps {
  expenses: Expense[]
  onDeleteExpense: (id: string) => void
}

export default function ExpenseDashboard({ expenses, onDeleteExpense }: ExpenseDashboardProps) {
  const [categoryFilter, setCategoryFilter] = useState<string>("All")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")

  const filteredExpenses = useMemo(() => {
    return expenses.filter((expense) => {
      const categoryMatch = categoryFilter === "All" || expense.category === categoryFilter
      const startDateMatch = !startDate || expense.date >= startDate
      const endDateMatch = !endDate || expense.date <= endDate

      return categoryMatch && startDateMatch && endDateMatch
    })
  }, [expenses, categoryFilter, startDate, endDate])

  const totalAmount = useMemo(() => {
    return filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0)
  }, [filteredExpenses])

  return (
    <div className="expense-dashboard">
      <div className="dashboard-filters">
        <div className="filter-group">
          <label htmlFor="category-filter">Category</label>
          <select id="category-filter" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            <option value="All">All Categories</option>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Shopping">Shopping</option>
            <option value="Bills">Bills</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="start-date">From</label>
          <input type="date" id="start-date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
        </div>

        <div className="filter-group">
          <label htmlFor="end-date">To</label>
          <input type="date" id="end-date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
        </div>
      </div>

      <div className="dashboard-summary">
        <div className="summary-card">
          <span className="summary-label">Total Expenses</span>
          <span className="summary-value">{filteredExpenses.length}</span>
        </div>
        <div className="summary-card">
          <span className="summary-label">Total Amount</span>
          <span className="summary-value">${totalAmount.toFixed(2)}</span>
        </div>
      </div>

      <div className="expense-table-container">
        {filteredExpenses.length === 0 ? (
          <div className="empty-state">
            <p>No expenses found. Add your first expense to get started!</p>
          </div>
        ) : (
          <table className="expense-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Amount</th>
                <th>Category</th>
                <th>Date</th>
                <th>Notes</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredExpenses.map((expense) => (
                <tr key={expense.id}>
                  <td data-label="Title">{expense.title}</td>
                  <td data-label="Amount" className="amount-cell">
                    ${expense.amount.toFixed(2)}
                  </td>
                  <td data-label="Category">
                    <span className={`category-badge category-${expense.category.toLowerCase()}`}>
                      {expense.category}
                    </span>
                  </td>
                  <td data-label="Date">{new Date(expense.date).toLocaleDateString()}</td>
                  <td data-label="Notes" className="notes-cell">
                    {expense.notes || "-"}
                  </td>
                  <td data-label="Actions">
                    <button
                      className="delete-button"
                      onClick={() => onDeleteExpense(expense.id)}
                      aria-label="Delete expense"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
