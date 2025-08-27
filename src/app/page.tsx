import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, School, User } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-8">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="items-center text-center">
          <CardTitle className="text-4xl font-headline mt-4">TestZen</CardTitle>
          <CardDescription className="text-lg">
            Your focused, offline-first exam solution.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center space-y-4">
          <p className="text-center text-muted-foreground">
            Please select your role to proceed.
          </p>
          <div className="w-full space-y-4">
            <Button asChild size="lg" className="w-full">
              <Link href="/center/login">
                <School className="mr-2 h-5 w-5" />
                Center Login
                <ArrowRight className="ml-auto h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" className="w-full" variant="secondary">
              <Link href="/student/login">
                <User className="mr-2 h-5 w-5" />
                Student Login
                <ArrowRight className="ml-auto h-5 w-5" />
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
