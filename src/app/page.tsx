import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TestTube2 } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-8">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="items-center text-center">
          <div className="rounded-full bg-primary p-4 text-primary-foreground">
             <TestTube2 className="h-10 w-10" />
          </div>
          <CardTitle className="text-4xl font-headline mt-4">TestZen</CardTitle>
          <CardDescription className="text-lg">
            Your focused, offline-first exam solution.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center space-y-6">
          <p className="text-center text-muted-foreground">
            Welcome to the TestZen examination portal. Please ensure you have read all instructions before proceeding.
          </p>
          <Button asChild size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/exam">Start Mock Exam</Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
