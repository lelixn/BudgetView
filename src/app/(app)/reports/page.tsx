import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CategoryPieChart } from "@/components/dashboard/category-pie-chart";
import { OverviewChart } from "@/components/dashboard/overview-chart";

export default function ReportsPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
      <div className="grid gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Spending Overview</CardTitle>
            <CardDescription>Your spending trend over the last 6 months.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2 h-[350px]">
            <OverviewChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Expenses by Category</CardTitle>
            <CardDescription>A breakdown of your spending by category for the current period.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] flex justify-center items-center">
            <CategoryPieChart />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
