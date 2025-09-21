import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Palette } from 'lucide-react';

export default function CategoriesPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
       <div className="flex items-center gap-4 mb-4">
        <Button variant="outline" size="icon" className="h-7 w-7" asChild>
          <Link href="/settings">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <h1 className="text-2xl font-bold tracking-tight">Manage Categories</h1>
      </div>
      <div className="flex items-center justify-center h-full">
        <Card className="w-full max-w-md text-center">
            <CardHeader>
                <div className="mx-auto bg-primary text-primary-foreground rounded-full h-16 w-16 flex items-center justify-center mb-4">
                <Palette className="h-8 w-8" />
                </div>
                <CardTitle>Feature Under Development</CardTitle>
                <CardDescription>
                We are currently building the category management feature.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Soon, you'll be able to add, edit, and delete your custom expense categories right here.</p>
            </CardContent>
        </Card>
      </div>
    </main>
  );
}
