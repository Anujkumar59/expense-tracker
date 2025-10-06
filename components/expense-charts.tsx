"use client"

import { useMemo } from "react"
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import type { Expense } from "@/app/page"

interface ExpenseChartsProps {
  expenses: Expense[]
}

const COLORS = {
  Food: "#3b82f6",
  Travel: "#10b981",
  Shopping: "#f59e0b",
  Bills: "#ef4444",
  Other: "#8b5cf6",
}

export default function ExpenseCharts({ expenses }: ExpenseChartsProps) {
  const categoryData = useMemo(() => {
    const categoryTotals: Record<string, number> = {}

    expenses.forEach((expense) => {
      categoryTotals[expense.category] = (categoryTotals[expense.category] || 0) + expense.amount
    })

    return Object.entries(categoryTotals).map(([name, value]) => ({
      name,
      value: Number.parseFloat(value.toFixed(2)),
    }))
  }, [expenses])

  const monthlyData = useMemo(() => {
    const monthlyTotals: Record<string, number> = {}

    expenses.forEach((expense) => {
      const date = new Date(expense.date)
      const monthYear = `${date.toLocaleString("default", { month: "short" })} ${date.getFullYear()}`

      monthlyTotals[monthYear] = (monthlyTotals[monthYear] || 0) + expense.amount
    })

    return Object.entries(monthlyTotals)
      .map(([month, total]) => ({
        month,
        total: Number.parseFloat(total.toFixed(2)),
      }))
      .slice(-6) // Last 6 months
  }, [expenses])

  if (expenses.length === 0) {
    return (
      <div className="empty-state">
        <p>Add expenses to see analytics and charts</p>
      </div>
    )
  }

  return (
    <div className="expense-charts">
      <div className="chart-container">
        <h3 className="chart-title">Expenses by Category</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={categoryData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {categoryData.map((entry) => (
                <Cell key={`cell-${entry.name}`} fill={COLORS[entry.name as keyof typeof COLORS]} />
              ))}
            </Pie>
            <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-container">
        <h3 className="chart-title">Monthly Expenses</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
            <Legend />
            <Bar dataKey="total" fill="#3b82f6" name="Total Expenses" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
