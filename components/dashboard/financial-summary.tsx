"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, DollarSign, Target } from "lucide-react"

interface FinancialSummaryProps {
  totalIncome: number
  totalExpenses: number
  balance: number
  monthlyBudget: number
  budgetRemaining: number
}

export function FinancialSummary({
  totalIncome,
  totalExpenses,
  balance,
  monthlyBudget,
  budgetRemaining,
}: FinancialSummaryProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Income</CardTitle>
          <TrendingUp className="h-4 w-4 text-chart-2" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-chart-2">{formatCurrency(totalIncome)}</div>
          <p className="text-xs text-muted-foreground">+20.1% from last month</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
          <TrendingDown className="h-4 w-4 text-chart-3" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-chart-3">{formatCurrency(totalExpenses)}</div>
          <p className="text-xs text-muted-foreground">+4.3% from last month</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Balance</CardTitle>
          <DollarSign className="h-4 w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${balance >= 0 ? "text-chart-2" : "text-destructive"}`}>
            {formatCurrency(balance)}
          </div>
          <p className="text-xs text-muted-foreground">{balance >= 0 ? "Positive balance" : "Negative balance"}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Budget Remaining</CardTitle>
          <Target className="h-4 w-4 text-chart-4" />
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${budgetRemaining >= 0 ? "text-chart-2" : "text-destructive"}`}>
            {formatCurrency(budgetRemaining)}
          </div>
          <p className="text-xs text-muted-foreground">of {formatCurrency(monthlyBudget)} budget</p>
        </CardContent>
      </Card>
    </div>
  )
}
