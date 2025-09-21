"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { format, subMonths, startOfMonth } from "date-fns";

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { EXPENSES } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";


const chartConfig = {
  desktop: {
    label: "Expenses",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

export function OverviewChart() {
  const monthlyExpenses: { [key: string]: number } = {};
  const today = new Date();
  for (let i = 0; i < 6; i++) {
    const month = subMonths(today, i);
    const monthKey = format(month, 'MMM');
    monthlyExpenses[monthKey] = 0;
  }

  EXPENSES.forEach(expense => {
    const expenseMonth = format(new Date(expense.date), 'MMM');
    if (monthlyExpenses.hasOwnProperty(expenseMonth)) {
      monthlyExpenses[expenseMonth] += expense.amount;
    }
  });

  const chartData = Object.keys(monthlyExpenses).map(month => ({
    month,
    desktop: monthlyExpenses[month],
  })).reverse();


  return (
    <ChartContainer config={chartConfig}>
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => formatCurrency(Number(value)/1000) + 'K'}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Bar dataKey="desktop" fill="var(--color-desktop)" radius={8} />
      </BarChart>
    </ChartContainer>
  )
}
