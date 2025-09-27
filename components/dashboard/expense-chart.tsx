"use client"

import { useEffect, useRef } from "react"
import * as d3 from "d3"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ExpenseData {
  category: string
  amount: number
  budget: number
}

interface ExpenseChartProps {
  data: ExpenseData[]
}

export function ExpenseChart({ data }: ExpenseChartProps) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!svgRef.current || !data.length) return

    const svg = d3.select(svgRef.current)
    svg.selectAll("*").remove()

    const margin = { top: 20, right: 30, bottom: 40, left: 60 }
    const width = 400 - margin.left - margin.right
    const height = 300 - margin.top - margin.bottom

    const g = svg
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`)

    const x0 = d3
      .scaleBand()
      .domain(data.map((d) => d.category))
      .rangeRound([0, width])
      .paddingInner(0.1)

    const x1 = d3.scaleBand().domain(["amount", "budget"]).rangeRound([0, x0.bandwidth()]).padding(0.05)

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(data, (d) => Math.max(d.amount, d.budget)) || 0])
      .nice()
      .rangeRound([height, 0])

    const colors = ["hsl(var(--chart-3))", "hsl(var(--chart-1))"]

    g.append("g")
      .selectAll("g")
      .data(data)
      .enter()
      .append("g")
      .attr("transform", (d) => `translate(${x0(d.category)},0)`)
      .selectAll("rect")
      .data((d) => [
        { key: "amount", value: d.amount, category: d.category },
        { key: "budget", value: d.budget, category: d.category },
      ])
      .enter()
      .append("rect")
      .attr("x", (d) => x1(d.key) || 0)
      .attr("y", (d) => y(d.value))
      .attr("width", x1.bandwidth())
      .attr("height", (d) => height - y(d.value))
      .attr("fill", (d, i) => colors[i % colors.length])

    g.append("g")
      .attr("class", "axis")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x0))
      .selectAll("text")
      .style("fill", "hsl(var(--muted-foreground))")

    g.append("g")
      .attr("class", "axis")
      .call(d3.axisLeft(y).tickFormat((d) => `$${d}`))
      .selectAll("text")
      .style("fill", "hsl(var(--muted-foreground))")

    // Legend
    const legend = g.append("g").attr("transform", `translate(${width - 100}, 20)`)

    const legendItems = legend
      .selectAll(".legend-item")
      .data(["Spent", "Budget"])
      .enter()
      .append("g")
      .attr("class", "legend-item")
      .attr("transform", (d, i) => `translate(0, ${i * 20})`)

    legendItems
      .append("rect")
      .attr("width", 12)
      .attr("height", 12)
      .attr("fill", (d, i) => colors[i])

    legendItems
      .append("text")
      .attr("x", 16)
      .attr("y", 9)
      .style("fill", "hsl(var(--foreground))")
      .style("font-size", "12px")
      .text((d) => d)
  }, [data])

  return (
    <Card className="chart-container">
      <CardHeader>
        <CardTitle>Budget vs Actual Expenses</CardTitle>
      </CardHeader>
      <CardContent>
        <svg ref={svgRef}></svg>
      </CardContent>
    </Card>
  )
}
