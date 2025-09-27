"use client"

import { useEffect, useRef } from "react"
import * as d3 from "d3"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface TrendData {
  date: string
  income: number
  expenses: number
}

interface IncomeTrendChartProps {
  data: TrendData[]
}

export function IncomeTrendChart({ data }: IncomeTrendChartProps) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!svgRef.current || !data.length) return

    const svg = d3.select(svgRef.current)
    svg.selectAll("*").remove()

    const margin = { top: 20, right: 30, bottom: 40, left: 60 }
    const width = 500 - margin.left - margin.right
    const height = 300 - margin.top - margin.bottom

    const g = svg
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`)

    const parseTime = d3.timeParse("%Y-%m-%d")
    const processedData = data.map((d) => ({
      ...d,
      date: parseTime(d.date)!,
    }))

    const x = d3
      .scaleTime()
      .domain(d3.extent(processedData, (d) => d.date) as [Date, Date])
      .range([0, width])

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(processedData, (d) => Math.max(d.income, d.expenses)) || 0])
      .nice()
      .range([height, 0])

    const incomeLine = d3
      .line<(typeof processedData)[0]>()
      .x((d) => x(d.date))
      .y((d) => y(d.income))
      .curve(d3.curveMonotoneX)

    const expenseLine = d3
      .line<(typeof processedData)[0]>()
      .x((d) => x(d.date))
      .y((d) => y(d.expenses))
      .curve(d3.curveMonotoneX)

    // Add gradient definitions
    const defs = svg.append("defs")

    const incomeGradient = defs
      .append("linearGradient")
      .attr("id", "income-gradient")
      .attr("gradientUnits", "userSpaceOnUse")
      .attr("x1", 0)
      .attr("y1", height)
      .attr("x2", 0)
      .attr("y2", 0)

    incomeGradient
      .append("stop")
      .attr("offset", "0%")
      .attr("stop-color", "hsl(var(--chart-2))")
      .attr("stop-opacity", 0.1)

    incomeGradient
      .append("stop")
      .attr("offset", "100%")
      .attr("stop-color", "hsl(var(--chart-2))")
      .attr("stop-opacity", 0.3)

    // Add area under income line
    const incomeArea = d3
      .area<(typeof processedData)[0]>()
      .x((d) => x(d.date))
      .y0(height)
      .y1((d) => y(d.income))
      .curve(d3.curveMonotoneX)

    g.append("path").datum(processedData).attr("fill", "url(#income-gradient)").attr("d", incomeArea)

    // Add income line
    g.append("path")
      .datum(processedData)
      .attr("fill", "none")
      .attr("stroke", "hsl(var(--chart-2))")
      .attr("stroke-width", 2)
      .attr("d", incomeLine)

    // Add expense line
    g.append("path")
      .datum(processedData)
      .attr("fill", "none")
      .attr("stroke", "hsl(var(--chart-3))")
      .attr("stroke-width", 2)
      .attr("d", expenseLine)

    // Add axes
    g.append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x).tickFormat(d3.timeFormat("%m/%d")))
      .selectAll("text")
      .style("fill", "hsl(var(--muted-foreground))")

    g.append("g")
      .call(d3.axisLeft(y).tickFormat((d) => `$${d}`))
      .selectAll("text")
      .style("fill", "hsl(var(--muted-foreground))")

    // Legend
    const legend = g.append("g").attr("transform", `translate(${width - 100}, 20)`)

    const legendData = [
      { label: "Income", color: "hsl(var(--chart-2))" },
      { label: "Expenses", color: "hsl(var(--chart-3))" },
    ]

    const legendItems = legend
      .selectAll(".legend-item")
      .data(legendData)
      .enter()
      .append("g")
      .attr("class", "legend-item")
      .attr("transform", (d, i) => `translate(0, ${i * 20})`)

    legendItems
      .append("line")
      .attr("x1", 0)
      .attr("x2", 12)
      .attr("y1", 6)
      .attr("y2", 6)
      .attr("stroke", (d) => d.color)
      .attr("stroke-width", 2)

    legendItems
      .append("text")
      .attr("x", 16)
      .attr("y", 9)
      .style("fill", "hsl(var(--foreground))")
      .style("font-size", "12px")
      .text((d) => d.label)
  }, [data])

  return (
    <Card className="chart-container">
      <CardHeader>
        <CardTitle>Income vs Expenses Trend</CardTitle>
      </CardHeader>
      <CardContent>
        <svg ref={svgRef}></svg>
      </CardContent>
    </Card>
  )
}
