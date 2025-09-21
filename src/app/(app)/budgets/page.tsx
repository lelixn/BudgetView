import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PiggyBank } from 'lucide-react';

export default function BudgetsPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="flex items-center justify-center h-full">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <div className="mx-auto bg-primary text-primary-foreground rounded-full h-16 w-16 flex items-center justify-center mb-4">
              <PiggyBank className="h-8 w-8" />
            </div>
            <CardTitle>Budgets Feature Coming Soon</CardTitle>
            <CardDescription>
              We're working hard to bring you a powerful budgeting tool.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">You'll soon be able to create and manage your budgets here to keep your spending in check and achieve your financial goals.</p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
