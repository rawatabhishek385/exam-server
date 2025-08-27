import { useState } from 'react';
import { questions, Answers } from '@/lib/exam-data';
import { QuestionDisplay } from './QuestionDisplay';
import { ExamTimer } from './ExamTimer';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ChevronLeft, ChevronRight, Eye } from 'lucide-react';

interface ExamUIProps {
  answers: Answers;
  setAnswers: (answers: Answers) => void;
  onTimeUp: () => void;
  onReview: () => void;
  initialQuestionIndex?: number;
}

export function ExamUI({ answers, setAnswers, onTimeUp, onReview, initialQuestionIndex = 0 }: ExamUIProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(initialQuestionIndex);
  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const handleAnswerChange = (answer: string) => {
    const newAnswers = { ...answers, [currentQuestion.id]: answer };
    setAnswers(newAnswers);
  };

  const goToNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const goToPrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };
  
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-10 flex items-center justify-between p-4 border-b bg-card shadow-sm">
        <h1 className="text-xl md:text-2xl font-headline text-primary">TestZen Mock Exam</h1>
        <ExamTimer initialTime={60 * 60} onTimeUp={onTimeUp} />
      </header>
      
      <main className="flex-1 container mx-auto py-8">
        <div className="max-w-4xl mx-auto">
          <QuestionDisplay
            question={currentQuestion}
            answer={answers[currentQuestion.id] || ''}
            onAnswerChange={handleAnswerChange}
          />
        </div>
      </main>

      <footer className="sticky bottom-0 bg-card border-t p-4">
        <div className="max-w-4xl mx-auto space-y-4">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
                <p>Question {currentQuestionIndex + 1} of {questions.length}</p>
                <p>{Math.round(progress)}% Complete</p>
            </div>
          <Progress value={progress} className="w-full" />
          <div className="flex justify-between items-center">
            <Button variant="outline" onClick={goToPrevious} disabled={currentQuestionIndex === 0}>
              <ChevronLeft /> Previous
            </Button>
            <Button variant="secondary" onClick={onReview}>
                <Eye /> Review Answers
            </Button>
            {currentQuestionIndex === questions.length - 1 ? (
              <Button onClick={onReview} className="bg-accent text-accent-foreground hover:bg-accent/90">
                Review & Submit <ChevronRight />
              </Button>
            ) : (
              <Button onClick={goToNext}>
                Next <ChevronRight />
              </Button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
