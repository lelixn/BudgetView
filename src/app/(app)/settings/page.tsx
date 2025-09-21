import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChevronRight, Palette, User } from "lucide-react";
import Link from "next/link";

export default function SettingsPage() {
  const settingsLinks = [
    {
      href: "/settings/profile",
      title: "Profile",
      description: "Manage your profile information.",
      icon: User,
    },
    {
      href: "/settings/categories",
      title: "Categories",
      description: "Manage your expense categories.",
      icon: Palette,
    },
  ];

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="grid gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">Manage your account and application settings.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {settingsLinks.map((link) => (
            <Link href={link.href} key={link.href} className="group">
              <Card className="h-full transition-all group-hover:border-primary/50 group-hover:shadow-md">
                <CardHeader className="flex flex-row items-center justify-between space-y-0">
                  <div className="space-y-1.5">
                    <CardTitle className="flex items-center gap-2">
                       <link.icon className="h-5 w-5 text-muted-foreground" />
                      {link.title}
                    </CardTitle>
                    <CardDescription>{link.description}</CardDescription>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
