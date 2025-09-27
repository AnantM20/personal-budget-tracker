"use client"
import { Edit, Trash2, Target, AlertTriangle } from "lucide-react"

export default function BudgetList({ budgets, loading, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="gradient-border">
        <div className="p-6">
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </div>
      </div>
    )
  }

  if (!budgets || budgets.length === 0) {
    return (
      <div className="gradient-border">
        <div className="p-6">
          <div className="text-center py-12 text-muted-foreground">
            <Target className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-medium mb-2">No budgets found</h3>
            <p>Create your first budget to start tracking expenses</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="gradient-border">
      <div className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-6">Your Budgets</h3>
        <div className="space-y-4">
          {budgets.map((budget) => (
            <div key={budget.id} className="p-6 bg-accent/30 rounded-lg hover:bg-accent/50 transition-colors group">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 rounded-full" style={{ backgroundColor: budget.category_color }}></div>
                  <h4 className="font-semibold text-foreground">{budget.category_name}</h4>
                  <span className="text-sm text-muted-foreground capitalize">{budget.period}</span>
                  {budget.percentage_used > 90 && <AlertTriangle className="w-4 h-4 text-destructive" />}
                </div>

                <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => onEdit(budget)}
                    className="p-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete(budget.id)}
                    className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm text-muted-foreground mb-2">
                  <span>Progress</span>
                  <span>{budget.percentage_used.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${
                      budget.percentage_used > 90
                        ? "bg-destructive"
                        : budget.percentage_used > 75
                          ? "bg-yellow-500"
                          : "bg-green-400"
                    }`}
                    style={{ width: `${Math.min(budget.percentage_used, 100)}%` }}
                  ></div>
                </div>
              </div>

              {/* Budget Details */}
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-sm text-muted-foreground">Budgeted</p>
                  <p className="font-semibold text-foreground">
                    ${Number.parseFloat(budget.amount).toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Spent</p>
                  <p className="font-semibold text-red-400">
                    ${Number.parseFloat(budget.spent_amount).toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Remaining</p>
                  <p className={`font-semibold ${budget.remaining_amount >= 0 ? "text-green-400" : "text-red-400"}`}>
                    $
                    {Math.abs(Number.parseFloat(budget.remaining_amount)).toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                    })}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
