"use client"

import type { Expense } from "@/app/page"

interface ExportButtonsProps {
  expenses: Expense[]
}

export default function ExportButtons({ expenses }: ExportButtonsProps) {
  const exportToCSV = () => {
    if (expenses.length === 0) {
      alert("No expenses to export")
      return
    }

    const headers = ["Title", "Amount", "Category", "Date", "Notes"]
    const csvContent = [
      headers.join(","),
      ...expenses.map((expense) =>
        [`"${expense.title}"`, expense.amount, expense.category, expense.date, `"${expense.notes}"`].join(","),
      ),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)

    link.setAttribute("href", url)
    link.setAttribute("download", `expenses_${new Date().toISOString().split("T")[0]}.csv`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const exportToPDF = () => {
    if (expenses.length === 0) {
      alert("No expenses to export")
      return
    }

    window.print()
  }

  return (
    <div className="export-buttons">
      <button className="export-button csv-button" onClick={exportToCSV}>
        📊 Export as CSV
      </button>
      <button className="export-button pdf-button" onClick={exportToPDF}>
        📄 Export as PDF
      </button>
      <p className="export-note">CSV exports download immediately. PDF export opens the print dialog.</p>
    </div>
  )
}
