import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BarChart, Package2, PieChart, TrendingUp } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
          <Package2 className="h-6 w-6 text-primary" />
          <span>BudgetView</span>
        </Link>
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/dashboard">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard">Get Started <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </header>
      <main className="flex-1">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
              Take Control of Your Finances
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              BudgetView is a simple and powerful expense tracker that helps you understand your spending habits and save more money.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/dashboard">Start Tracking for Free</Link>
              </Button>
            </div>
          </div>
        </section>
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="relative rounded-xl border bg-card text-card-foreground shadow-xl overflow-hidden">
             <Image
                src="https://picsum.photos/seed/dashboard/1200/600"
                alt="BudgetView Dashboard Preview"
                width={1200}
                height={600}
                className="w-full"
                data-ai-hint="dashboard financial"
              />
          </div>
        </section>
        <section className="bg-secondary/50 py-20 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Features to Empower You</h2>
              <p className="mt-3 max-w-2xl mx-auto text-muted-foreground">
                Everything you need to manage your personal finances effectively.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground mb-4">
                    <PieChart className="h-6 w-6" />
                  </div>
                  <CardTitle>AI-Powered Categorization</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Our AI suggests categories for your expenses, making tracking fast and accurate.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground mb-4">
                    <BarChart className="h-6 w-6" />
                  </div>
                  <CardTitle>Insightful Reports</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Visualize your spending with beautiful, easy-to-understand charts and reports.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                   <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground mb-4">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                  <CardTitle>Track Your Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Set budgets and see your financial health improve over time with clear summaries.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-card border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} BudgetView. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
