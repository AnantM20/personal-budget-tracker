"use client"

import { useState, useEffect } from "react"
import { Plus } from "lucide-react"
import api from "../../services/api"
import BudgetForm from "./BudgetForm"
import BudgetList from "./BudgetList"
import BudgetOverview from "./BudgetOverview"
import toast from "react-hot-toast"

export default function Budgets() {
  const [budgets, setBudgets] = useState([])
  const [categories, setCategories] = useState([])
  const [overview, setOverview] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingBudget, setEditingBudget] = useState(null)

  useEffect(() => {
    fetchBudgets()
    fetchCategories()
    fetchOverview()
  }, [])

  const fetchBudgets = async () => {
    try {
      const response = await api.get("/budgets/")
      setBudgets(response.data.results || response.data)
    } catch (error) {
      console.error("Failed to fetch budgets:", error)
      toast.error("Failed to load budgets")
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await api.get("/transactions/categories/")
      setCategories(response.data.results || response.data)
    } catch (error) {
      console.error("Failed to fetch categories:", error)
    }
  }

  const fetchOverview = async () => {
    try {
      const response = await api.get("/budgets/overview/")
      setOverview(response.data)
    } catch (error) {
      console.error("Failed to fetch budget overview:", error)
    }
  }

  const handleCreateBudget = async (data) => {
    try {
      await api.post("/budgets/", data)
      toast.success("Budget created successfully")
      setShowForm(false)
      fetchBudgets()
      fetchOverview()
    } catch (error) {
      console.error("Failed to create budget:", error)
      toast.error("Failed to create budget")
    }
  }

  const handleUpdateBudget = async (id, data) => {
    try {
      await api.put(`/budgets/${id}/`, data)
      toast.success("Budget updated successfully")
      setEditingBudget(null)
      fetchBudgets()
      fetchOverview()
    } catch (error) {
      console.error("Failed to update budget:", error)
      toast.error("Failed to update budget")
    }
  }

  const handleDeleteBudget = async (id) => {
    if (!window.confirm("Are you sure you want to delete this budget?")) return

    try {
      await api.delete(`/budgets/${id}/`)
      toast.success("Budget deleted successfully")
      fetchBudgets()
      fetchOverview()
    } catch (error) {
      console.error("Failed to delete budget:", error)
      toast.error("Failed to delete budget")
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Budgets</h1>
          <p className="text-muted-foreground mt-1">Set and track your spending limits</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="btn-primary text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Create Budget</span>
        </button>
      </div>

      {/* Budget Overview */}
      {overview && <BudgetOverview overview={overview} />}

      {/* Budget List */}
      <BudgetList budgets={budgets} loading={loading} onEdit={setEditingBudget} onDelete={handleDeleteBudget} />

      {/* Budget Form Modal */}
      {(showForm || editingBudget) && (
        <BudgetForm
          budget={editingBudget}
          categories={categories.filter((cat) => cat.type === "expense")}
          onSubmit={editingBudget ? (data) => handleUpdateBudget(editingBudget.id, data) : handleCreateBudget}
          onClose={() => {
            setShowForm(false)
            setEditingBudget(null)
          }}
        />
      )}
    </div>
  )
}
