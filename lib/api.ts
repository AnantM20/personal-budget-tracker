// API utilities for Django REST API integration
export interface Transaction {
  id: number
  amount: number
  description: string
  category: string
  type: "income" | "expense"
  date: string
  user: number
}

export interface Budget {
  id: number
  category: string
  amount: number
  month: string
  user: number
}

export interface FinancialSummary {
  total_income: number
  total_expenses: number
  balance: number
  monthly_budget: number
  budget_remaining: number
}

// Mock data for demonstration
const mockTransactions: Transaction[] = [
  { id: 1, amount: 5000, description: "Salary", category: "Salary", type: "income", date: "2024-01-01", user: 1 },
  { id: 2, amount: 1200, description: "Rent", category: "Housing", type: "expense", date: "2024-01-02", user: 1 },
  { id: 3, amount: 300, description: "Groceries", category: "Food", type: "expense", date: "2024-01-03", user: 1 },
  { id: 4, amount: 150, description: "Utilities", category: "Bills", type: "expense", date: "2024-01-04", user: 1 },
  {
    id: 5,
    amount: 200,
    description: "Entertainment",
    category: "Entertainment",
    type: "expense",
    date: "2024-01-05",
    user: 1,
  },
]

const mockBudgets: Budget[] = [
  { id: 1, category: "Housing", amount: 1500, month: "2024-01", user: 1 },
  { id: 2, category: "Food", amount: 500, month: "2024-01", user: 1 },
  { id: 3, category: "Entertainment", amount: 300, month: "2024-01", user: 1 },
  { id: 4, category: "Bills", amount: 200, month: "2024-01", user: 1 },
]

export class ApiService {
  private static getHeaders() {
    const token = localStorage.getItem("auth_token")
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    }
  }

  // Transaction methods
  static async getTransactions(): Promise<Transaction[]> {
    // Mock implementation - replace with actual API call
    return mockTransactions
  }

  static async createTransaction(transaction: Omit<Transaction, "id" | "user">): Promise<Transaction> {
    // Mock implementation
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now(),
      user: 1,
    }
    mockTransactions.push(newTransaction)
    return newTransaction
  }

  static async updateTransaction(id: number, transaction: Partial<Transaction>): Promise<Transaction> {
    // Mock implementation
    const index = mockTransactions.findIndex((t) => t.id === id)
    if (index !== -1) {
      mockTransactions[index] = { ...mockTransactions[index], ...transaction }
      return mockTransactions[index]
    }
    throw new Error("Transaction not found")
  }

  static async deleteTransaction(id: number): Promise<void> {
    // Mock implementation
    const index = mockTransactions.findIndex((t) => t.id === id)
    if (index !== -1) {
      mockTransactions.splice(index, 1)
    }
  }

  // Budget methods
  static async getBudgets(): Promise<Budget[]> {
    return mockBudgets
  }

  static async createBudget(budget: Omit<Budget, "id" | "user">): Promise<Budget> {
    const newBudget: Budget = {
      ...budget,
      id: Date.now(),
      user: 1,
    }
    mockBudgets.push(newBudget)
    return newBudget
  }

  static async updateBudget(id: number, budget: Partial<Budget>): Promise<Budget> {
    const index = mockBudgets.findIndex((b) => b.id === id)
    if (index !== -1) {
      mockBudgets[index] = { ...mockBudgets[index], ...budget }
      return mockBudgets[index]
    }
    throw new Error("Budget not found")
  }

  // Summary methods
  static async getFinancialSummary(): Promise<FinancialSummary> {
    const transactions = await this.getTransactions()
    const budgets = await this.getBudgets()

    const totalIncome = transactions.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0)

    const totalExpenses = transactions.filter((t) => t.type === "expense").reduce((sum, t) => sum + t.amount, 0)

    const monthlyBudget = budgets.reduce((sum, b) => sum + b.amount, 0)

    return {
      total_income: totalIncome,
      total_expenses: totalExpenses,
      balance: totalIncome - totalExpenses,
      monthly_budget: monthlyBudget,
      budget_remaining: monthlyBudget - totalExpenses,
    }
  }
}
