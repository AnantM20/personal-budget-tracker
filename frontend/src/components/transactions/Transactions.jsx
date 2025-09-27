"use client"

import { useState, useEffect } from "react"
import { Plus, Search } from "lucide-react"
import api from "../../services/api"
import TransactionForm from "./TransactionForm"
import TransactionList from "./TransactionList"
import toast from "react-hot-toast"

export default function Transactions() {
  const [transactions, setTransactions] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState(null)
  const [filters, setFilters] = useState({
    type: "",
    category: "",
    search: "",
    start_date: "",
    end_date: "",
  })

  useEffect(() => {
    fetchTransactions()
    fetchCategories()
  }, [filters])

  const fetchTransactions = async () => {
    try {
      const params = new URLSearchParams()
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value)
      })

      const response = await api.get(`/transactions/?${params}`)
      setTransactions(response.data.results || response.data)
    } catch (error) {
      console.error("Failed to fetch transactions:", error)
      toast.error("Failed to load transactions")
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

  const handleCreateTransaction = async (data) => {
    try {
      await api.post("/transactions/", data)
      toast.success("Transaction created successfully")
      setShowForm(false)
      fetchTransactions()
    } catch (error) {
      console.error("Failed to create transaction:", error)
      toast.error("Failed to create transaction")
    }
  }

  const handleUpdateTransaction = async (id, data) => {
    try {
      await api.put(`/transactions/${id}/`, data)
      toast.success("Transaction updated successfully")
      setEditingTransaction(null)
      fetchTransactions()
    } catch (error) {
      console.error("Failed to update transaction:", error)
      toast.error("Failed to update transaction")
    }
  }

  const handleDeleteTransaction = async (id) => {
    if (!window.confirm("Are you sure you want to delete this transaction?")) return

    try {
      await api.delete(`/transactions/${id}/`)
      toast.success("Transaction deleted successfully")
      fetchTransactions()
    } catch (error) {
      console.error("Failed to delete transaction:", error)
      toast.error("Failed to delete transaction")
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Transactions</h1>
          <p className="text-muted-foreground mt-1">Manage your income and expenses</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="btn-primary text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Transaction</span>
        </button>
      </div>

      {/* Filters */}
      <div className="gradient-border">
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search transactions..."
                  value={filters.search}
                  onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                  className="w-full pl-10 pr-4 py-2 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-foreground placeholder-muted-foreground"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Type</label>
              <select
                value={filters.type}
                onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-foreground"
              >
                <option value="">All Types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Category</label>
              <select
                value={filters.category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-foreground"
              >
                <option value="">All Categories</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Start Date</label>
              <input
                type="date"
                value={filters.start_date}
                onChange={(e) => setFilters({ ...filters, start_date: e.target.value })}
                className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-foreground"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">End Date</label>
              <input
                type="date"
                value={filters.end_date}
                onChange={(e) => setFilters({ ...filters, end_date: e.target.value })}
                className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-foreground"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Transaction List */}
      <TransactionList
        transactions={transactions}
        loading={loading}
        onEdit={setEditingTransaction}
        onDelete={handleDeleteTransaction}
      />

      {/* Transaction Form Modal */}
      {(showForm || editingTransaction) && (
        <TransactionForm
          transaction={editingTransaction}
          categories={categories}
          onSubmit={
            editingTransaction
              ? (data) => handleUpdateTransaction(editingTransaction.id, data)
              : handleCreateTransaction
          }
          onClose={() => {
            setShowForm(false)
            setEditingTransaction(null)
          }}
        />
      )}
    </div>
  )
}
