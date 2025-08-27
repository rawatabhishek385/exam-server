import { questions, Answers } from '@/lib/exam-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ReviewScreenProps {
  answers: Answers;
  onEdit: (questionIndex: number) => void;
  onSubmit: () => void;
}

export function ReviewScreen({ answers, onEdit, onSubmit }: ReviewScreenProps) {
  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="p-4 border-b bg-card">
          <h1 className="text-2xl font-headline text-center">Review Your Answers</h1>
      </header>
      <ScrollArea className="flex-1">
        <div className="p-4 md:p-8 space-y-6">
            {questions.map((q, index) => (
            <Card key={q.id} className="shadow-sm">
                <CardHeader>
                <CardTitle className="text-base font-semibold">
                    Q{q.id}: {q.question}
                </CardTitle>
                </CardHeader>
                <CardContent className="flex items-start justify-between">
                    <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">Your Answer:</p>
                        <p className="text-base font-medium italic">
                            {answers[q.id] ? `"${answers[q.id]}"` : 'Not Answered'}
                        </p>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => onEdit(index)}>
                        Edit
                    </Button>
                </CardContent>
            </Card>
            ))}
        </div>
      </ScrollArea>
       <footer className="p-4 border-t bg-card sticky bottom-0">
          <div className="max-w-4xl mx-auto flex justify-end gap-4">
            <Button variant="outline" size="lg" onClick={() => onEdit(questions.length - 1)}>Back to Exam</Button>
            <Button size="lg" onClick={onSubmit} className="bg-accent text-accent-foreground hover:bg-accent/90">
              Submit Exam
            </Button>
          </div>
        </footer>
    </div>
  );
}
