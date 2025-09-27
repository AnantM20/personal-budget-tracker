"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { FinancialSummary } from "@/components/dashboard/financial-summary"
import { ExpenseChart } from "@/components/dashboard/expense-chart"
import { IncomeTrendChart } from "@/components/dashboard/income-trend-chart"
import { TransactionForm } from "@/components/transactions/transaction-form"
import { TransactionList } from "@/components/transactions/transaction-list"
import { BudgetForm } from "@/components/budget/budget-form"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus } from "lucide-react"
import { AuthService } from "@/lib/auth"
import { ApiService, type Transaction, type Budget, type FinancialSummary as FinancialSummaryType } from "@/lib/api"

export default function DashboardPage() {
  const router = useRouter()
  const [summary, setSummary] = useState<FinancialSummaryType | null>(null)
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [budgets, setBudgets] = useState<Budget[]>([])
  const [showTransactionForm, setShowTransactionForm] = useState(false)
  const [showBudgetForm, setShowBudgetForm] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null)
  const [editingBudget, setBudget] = useState<Budget | null>(null)

  useEffect(() => {
    if (!AuthService.isAuthenticated()) {
      router.push("/")
      return
    }

    loadData()
  }, [router])

  const loadData = async () => {
    try {
      const [summaryData, transactionsData, budgetsData] = await Promise.all([
        ApiService.getFinancialSummary(),
        ApiService.getTransactions(),
        ApiService.getBudgets(),
      ])

      setSummary(summaryData)
      setTransactions(transactionsData)
      setBudgets(budgetsData)
    } catch (error) {
      console.error("Failed to load data:", error)
    }
  }

  const handleTransactionSubmit = async (transactionData: Omit<Transaction, "id" | "user">) => {
    try {
      if (editingTransaction) {
        await ApiService.updateTransaction(editingTransaction.id, transactionData)
      } else {
        await ApiService.createTransaction(transactionData)
      }
      await loadData()
      setShowTransactionForm(false)
      setEditingTransaction(null)
    } catch (error) {
      console.error("Failed to save transaction:", error)
    }
  }

  const handleTransactionDelete = async (id: number) => {
    try {
      await ApiService.deleteTransaction(id)
      await loadData()
    } catch (error) {
      console.error("Failed to delete transaction:", error)
    }
  }

  const handleBudgetSubmit = async (budgetData: Omit<Budget, "id" | "user">) => {
    try {
      if (editingBudget) {
        await ApiService.updateBudget(editingBudget.id, budgetData)
      } else {
        await ApiService.createBudget(budgetData)
      }
      await loadData()
      setShowBudgetForm(false)
      setBudget(null)
    } catch (error) {
      console.error("Failed to save budget:", error)
    }
  }

  // Prepare chart data
  const expenseChartData = budgets.map((budget) => {
    const spent = transactions
      .filter((t) => t.type === "expense" && t.category === budget.category)
      .reduce((sum, t) => sum + t.amount, 0)

    return {
      category: budget.category,
      amount: spent,
      budget: budget.amount,
    }
  })

  const trendChartData = [
    { date: "2024-01-01", income: 5000, expenses: 1850 },
    { date: "2024-01-02", income: 5200, expenses: 1900 },
    { date: "2024-01-03", income: 5100, expenses: 1750 },
    { date: "2024-01-04", income: 5300, expenses: 2000 },
    { date: "2024-01-05", income: 5000, expenses: 1800 },
  ]

  if (!summary) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Financial Dashboard</h1>
          <p className="text-muted-foreground">Track your income, expenses, and budget</p>
        </div>

        <FinancialSummary
          totalIncome={summary.total_income}
          totalExpenses={summary.total_expenses}
          balance={summary.balance}
          monthlyBudget={summary.monthly_budget}
          budgetRemaining={summary.budget_remaining}
        />

        <div className="grid gap-6 mt-8 lg:grid-cols-2">
          <ExpenseChart data={expenseChartData} />
          <IncomeTrendChart data={trendChartData} />
        </div>

        <div className="mt-8">
          <Tabs defaultValue="transactions" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="transactions">Transactions</TabsTrigger>
              <TabsTrigger value="budgets">Budget Management</TabsTrigger>
            </TabsList>

            <TabsContent value="transactions" className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Transaction Management</h2>
                <Button onClick={() => setShowTransactionForm(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Transaction
                </Button>
              </div>

              {showTransactionForm && (
                <TransactionForm
                  transaction={editingTransaction || undefined}
                  onSubmit={handleTransactionSubmit}
                  onCancel={() => {
                    setShowTransactionForm(false)
                    setEditingTransaction(null)
                  }}
                />
              )}

              <TransactionList
                transactions={transactions}
                onEdit={(transaction) => {
                  setEditingTransaction(transaction)
                  setShowTransactionForm(true)
                }}
                onDelete={handleTransactionDelete}
              />
            </TabsContent>

            <TabsContent value="budgets" className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Budget Management</h2>
                <Button onClick={() => setShowBudgetForm(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Set Budget
                </Button>
              </div>

              {showBudgetForm && (
                <BudgetForm
                  budget={editingBudget || undefined}
                  onSubmit={handleBudgetSubmit}
                  onCancel={() => {
                    setShowBudgetForm(false)
                    setBudget(null)
                  }}
                />
              )}

              <div className="grid gap-4">
                {budgets.map((budget) => {
                  const spent = transactions
                    .filter((t) => t.type === "expense" && t.category === budget.category)
                    .reduce((sum, t) => sum + t.amount, 0)
                  const remaining = budget.amount - spent
                  const percentage = (spent / budget.amount) * 100

                  return (
                    <div key={budget.id} className="p-4 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="font-medium">{budget.category}</h3>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setBudget(budget)
                            setShowBudgetForm(true)
                          }}
                        >
                          Edit
                        </Button>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Spent: ${spent.toFixed(2)}</span>
                          <span>Budget: ${budget.amount.toFixed(2)}</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${percentage > 100 ? "bg-destructive" : "bg-primary"}`}
                            style={{ width: `${Math.min(percentage, 100)}%` }}
                          />
                        </div>
                        <div className={`text-sm ${remaining >= 0 ? "text-chart-2" : "text-destructive"}`}>
                          {remaining >= 0
                            ? `$${remaining.toFixed(2)} remaining`
                            : `$${Math.abs(remaining).toFixed(2)} over budget`}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
