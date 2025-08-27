import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, XCircle } from "lucide-react";
import Link from "next/link";

// Mock data for results
const results = [
  { question: "What is the capital of France?", yourAnswer: "Paris", correctAnswer: "Paris", isCorrect: true, marks: 1 },
  { question: "The sun revolves around the Earth.", yourAnswer: "False", correctAnswer: "False", isCorrect: true, marks: 1 },
  { question: "The largest planet in our solar system is ________.", yourAnswer: "Jupiter", correctAnswer: "Jupiter", isCorrect: true, marks: 2 },
  { question: "Explain the concept of photosynthesis in 50 words.", yourAnswer: "A process used by plants to convert light energy into chemical energy.", correctAnswer: "A process used by plants, algae, and some bacteria to convert light energy into chemical energy, through a process that converts carbon dioxide and water into glucose (sugar) and oxygen.", isCorrect: false, marks: 0 },
  { question: "Describe the impact of the industrial revolution on society (100-120 words).", yourAnswer: "It led to urbanization and new social classes.", correctAnswer: "The Industrial Revolution led to a massive shift from agrarian societies to industrial and urban societies. It introduced new technologies, factory systems, and led to the growth of cities. It also created new social classes, such as the industrial bourgeoisie and the proletariat, and led to significant social and economic changes, including improved standards of living for some and harsh working conditions for others.", isCorrect: false, marks: 3 },
  { question: "Which element has the atomic number 1?", yourAnswer: "Hydrogen", correctAnswer: "Hydrogen", isCorrect: true, marks: 1 },
];

const totalMarks = results.reduce((acc, r) => acc + r.marks, 0);
const maxMarks = 15;


export default function ResultsPage() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <Card className="max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline">Exam Results</CardTitle>
          <CardDescription>Here is a summary of your performance.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center mb-8 p-6 bg-muted rounded-lg">
            <p className="text-lg text-muted-foreground">You Scored</p>
            <p className="text-6xl font-bold text-primary">{totalMarks} / {maxMarks}</p>
          </div>

          <div className="space-y-6">
            {results.map((result, index) => (
              <div key={index} className="border-b pb-4">
                <p className="font-semibold">{index + 1}. {result.question}</p>
                <div className="mt-2 flex items-start gap-4">
                  <div>
                    {result.isCorrect ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm"><span className="font-medium text-muted-foreground">Your Answer: </span>{result.yourAnswer}</p>
                    {!result.isCorrect && (
                       <p className="text-sm mt-1"><span className="font-medium text-muted-foreground">Correct Answer: </span>{result.correctAnswer}</p>
                    )}
                     <p className="text-sm mt-1"><span className="font-medium text-muted-foreground">Marks Obtained: </span>{result.marks}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

           <div className="mt-8 text-center">
             <Button asChild>
                <Link href="/">Back to Home</Link>
             </Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
