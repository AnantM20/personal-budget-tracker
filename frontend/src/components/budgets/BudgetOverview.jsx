import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"

const COLORS = [
  "hsl(220, 100%, 50%)",
  "hsl(0, 84%, 60%)",
  "hsl(142, 76%, 36%)",
  "hsl(47, 96%, 53%)",
  "hsl(280, 100%, 70%)",
]

export default function BudgetOverview({ overview }) {
  if (!overview || !overview.budgets || overview.budgets.length === 0) {
    return null
  }

  const chartData = overview.budgets.map((budget, index) => ({
    name: budget.category,
    budgeted: budget.budgeted,
    spent: budget.spent,
    color: budget.category_color || COLORS[index % COLORS.length],
  }))

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="text-foreground font-medium">{data.name}</p>
          <p className="text-primary">
            Budgeted: ${data.budgeted.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </p>
          <p className="text-red-400">Spent: ${data.spent.toLocaleString("en-US", { minimumFractionDigits: 2 })}</p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Summary Cards */}
      <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="gradient-border card-hover">
          <div className="p-6 text-center">
            <h3 className="text-sm font-medium text-muted-foreground mb-2">Total Budget</h3>
            <p className="text-2xl font-bold text-foreground">
              ${overview.total_budget.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </p>
          </div>
        </div>

        <div className="gradient-border card-hover">
          <div className="p-6 text-center">
            <h3 className="text-sm font-medium text-muted-foreground mb-2">Total Spent</h3>
            <p className="text-2xl font-bold text-red-400">
              ${overview.total_spent.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </p>
          </div>
        </div>

        <div className="gradient-border card-hover">
          <div className="p-6 text-center">
            <h3 className="text-sm font-medium text-muted-foreground mb-2">Remaining</h3>
            <p className={`text-2xl font-bold ${overview.total_remaining >= 0 ? "text-green-400" : "text-red-400"}`}>
              ${Math.abs(overview.total_remaining).toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </p>
          </div>
        </div>
      </div>

      {/* Budget Distribution Chart */}
      <div className="gradient-border card-hover">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Budget Distribution</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="budgeted"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
