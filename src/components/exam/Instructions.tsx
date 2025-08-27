import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

interface InstructionsProps {
  onStartExam: () => void;
}

const instructions = [
  "Read all questions carefully before answering.",
  "This is a mock exam and does not count towards any official grade.",
  "You will have 60 minutes to complete the exam.",
  "The exam consists of multiple-choice, true/false, fill-in-the-blanks, and subjective questions.",
  "You can review your answers before final submission.",
  "Do not close the browser window or navigate away from the exam page.",
];

export function Instructions({ onStartExam }: InstructionsProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-headline">Exam Instructions</CardTitle>
          <CardDescription>Please read the following instructions carefully before starting.</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {instructions.map((inst, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                <span>{inst}</span>
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter>
          <Button onClick={onStartExam} size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
            I Understand, Start Exam
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
