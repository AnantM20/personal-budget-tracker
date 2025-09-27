import { TrendingUp, TrendingDown, DollarSign, CreditCard } from "lucide-react"

export default function FinancialSummary({ summary }) {
  if (!summary) return null

  const cards = [
    {
      title: "Total Balance",
      value: summary.balance,
      icon: DollarSign,
      color: summary.balance >= 0 ? "text-green-400" : "text-red-400",
      bgColor: summary.balance >= 0 ? "bg-green-400/10" : "bg-red-400/10",
    },
    {
      title: "Total Income",
      value: summary.total_income,
      icon: TrendingUp,
      color: "text-green-400",
      bgColor: "bg-green-400/10",
    },
    {
      title: "Total Expenses",
      value: summary.total_expenses,
      icon: TrendingDown,
      color: "text-red-400",
      bgColor: "bg-red-400/10",
    },
    {
      title: "Transactions",
      value: summary.recent_transactions?.length || 0,
      icon: CreditCard,
      color: "text-blue-400",
      bgColor: "bg-blue-400/10",
      isCount: true,
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <div key={card.title} className="gradient-border card-hover">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{card.title}</p>
                <p className="text-2xl font-bold text-foreground mt-2">
                  {card.isCount
                    ? card.value
                    : `$${Math.abs(card.value).toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
                </p>
              </div>
              <div className={`p-3 rounded-xl ${card.bgColor}`}>
                <card.icon className={`w-6 h-6 ${card.color}`} />
              </div>
            </div>

            {/* Trend indicator */}
            <div className="mt-4 flex items-center">
              <div className={`flex items-center space-x-1 ${card.color}`}>
                {card.title === "Total Balance" && summary.balance >= 0 && (
                  <>
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm font-medium">Positive</span>
                  </>
                )}
                {card.title === "Total Balance" && summary.balance < 0 && (
                  <>
                    <TrendingDown className="w-4 h-4" />
                    <span className="text-sm font-medium">Negative</span>
                  </>
                )}
                {card.title !== "Total Balance" && <span className="text-sm font-medium">This month</span>}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
