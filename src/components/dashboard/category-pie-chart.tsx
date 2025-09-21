"use client"

import * as React from "react"
import { Pie, PieChart, Sector } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { EXPENSES, CATEGORIES } from "@/lib/data"
import { cn } from "@/lib/utils"

const chartConfig = {
  expenses: {
    label: "Expenses",
  },
  ...CATEGORIES.reduce((acc, category) => {
    acc[category.name] = { label: category.name };
    return acc;
  }, {}),
}

export function CategoryPieChart() {
  const [activeIndex, setActiveIndex] = React.useState(0)

  const expensesByCategory = EXPENSES.reduce((acc, expense) => {
    const category = CATEGORIES.find(c => c.id === expense.categoryId);
    if (category) {
      if (!acc[category.name]) {
        acc[category.name] = 0;
      }
      acc[category.name] += expense.amount;
    }
    return acc;
  }, {});

  const chartData = Object.keys(expensesByCategory).map((categoryName, index) => {
    const category = CATEGORIES.find(c => c.name === categoryName);
    return {
      category: categoryName,
      amount: expensesByCategory[categoryName],
      fill: `hsl(var(--chart-${(index % 5) + 1}))`,
      icon: category?.icon
    };
  });

  const activeSegment = chartData[activeIndex];

  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square h-full"
    >
      <PieChart>
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Pie
          data={chartData}
          dataKey="amount"
          nameKey="category"
          innerRadius={60}
          strokeWidth={5}
          activeIndex={activeIndex}
          activeShape={({ outerRadius = 0, ...props }) => (
            <Sector {...props} outerRadius={outerRadius + 10} />
          )}
          onMouseOver={(_, index) => setActiveIndex(index)}
        />
      </PieChart>
      {activeSegment && (
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform">
          <div className="text-center">
            <span className="text-lg font-bold">
              {activeSegment.amount.toLocaleString("en-US", {
                style: "currency",
                currency: "USD",
              })}
            </span>
            <p className="text-sm text-muted-foreground">{activeSegment.category}</p>
          </div>
        </div>
      )}
    </ChartContainer>
  )
}
