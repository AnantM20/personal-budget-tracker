"use client"

import { useState, useEffect } from "react"
import api from "../../services/api"
import FinancialSummary from "./FinancialSummary"
import ExpenseChart from "./ExpenseChart"
import IncomeTrendChart from "./IncomeTrendChart"
import RecentTransactions from "./RecentTransactions"
import toast from "react-hot-toast"

export default function Dashboard() {
  const [summary, setSummary] = useState(null)
  const [trends, setTrends] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const [summaryRes, trendsRes] = await Promise.all([
        api.get("/transactions/summary/"),
        api.get("/transactions/trends/"),
      ])

      setSummary(summaryRes.data)
      setTrends(trendsRes.data)
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error)
      toast.error("Failed to load dashboard data")
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back! Here's your financial overview.</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">Current Month</p>
          <p className="text-lg font-semibold text-foreground">
            {new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          </p>
        </div>
      </div>

      {/* Financial Summary Cards */}
      <FinancialSummary summary={summary} />

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ExpenseChart data={summary?.expense_categories || []} />
        <IncomeTrendChart data={trends} />
      </div>

      {/* Recent Transactions */}
      <RecentTransactions transactions={summary?.recent_transactions || []} />
    </div>
  )
}
