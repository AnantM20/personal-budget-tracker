import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"

const COLORS = [
  "hsl(220, 100%, 50%)",
  "hsl(0, 84%, 60%)",
  "hsl(142, 76%, 36%)",
  "hsl(47, 96%, 53%)",
  "hsl(280, 100%, 70%)",
  "hsl(200, 100%, 50%)",
  "hsl(30, 100%, 50%)",
  "hsl(120, 100%, 40%)",
]

export default function ExpenseChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="gradient-border card-hover">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Expense Breakdown</h3>
          <div className="flex items-center justify-center h-64 text-muted-foreground">
            <p>No expense data available</p>
          </div>
        </div>
      </div>
    )
  }

  const chartData = data.map((item, index) => ({
    name: item.category__name,
    value: Number.parseFloat(item.total),
    color: item.category__color || COLORS[index % COLORS.length],
  }))

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0]
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="text-foreground font-medium">{data.name}</p>
          <p className="text-primary">${data.value.toLocaleString("en-US", { minimumFractionDigits: 2 })}</p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="gradient-border card-hover">
      <div className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Expense Breakdown</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          {chartData.slice(0, 6).map((item, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
              <span className="text-sm text-muted-foreground truncate">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
