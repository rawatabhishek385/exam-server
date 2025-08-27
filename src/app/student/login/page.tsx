"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function StudentLoginPage() {
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle login logic here
        router.push('/exam');
    }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-8">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="items-center text-center">
          <div className="rounded-full bg-primary p-4 text-primary-foreground">
             <User className="h-10 w-10" />
          </div>
          <CardTitle className="text-3xl font-headline mt-4">Student Login</CardTitle>
          <CardDescription>
            Enter your credentials to start the exam.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="student-id">Student ID</Label>
                <Input id="student-id" placeholder="Enter your student ID" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="Enter your password" />
            </div>
            <Button type="submit" className="w-full">Login & Start Exam</Button>
            <Button variant="link" asChild className="w-full">
                <Link href="/">Back to Home</Link>
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
