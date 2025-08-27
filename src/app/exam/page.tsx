"use client";

import { useState } from 'react';
import { Answers, questions } from '@/lib/exam-data';
import { Instructions } from '@/components/exam/Instructions';
import { ReviewScreen } from '@/components/exam/ReviewScreen';
import { ExamUI } from '@/components/exam/ExamUI';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, PartyPopper } from 'lucide-react';
import Link from 'next/link';

type ExamState = 'instructions' | 'in-progress' | 'review' | 'submitted' | 'time-up';

export default function ExamPage() {
  const [examState, setExamState] = useState<ExamState>('instructions');
  const [answers, setAnswers] = useState<Answers>({});
  const [editQuestionIndex, setEditQuestionIndex] = useState(0);

  const handleStartExam = () => setExamState('in-progress');
  
  const handleTimeUp = () => {
    // Optionally auto-submit answers here
    setExamState('time-up');
  };

  const handleReview = () => {
    setExamState('review');
  };

  const handleSubmit = () => {
    // Here you would typically send answers to a server
    console.log('Submitting answers:', answers);
    setExamState('submitted');
  };

  const handleEditAnswer = (questionIndex: number) => {
    setEditQuestionIndex(questionIndex);
    setExamState('in-progress');
  }

  const resetExam = () => {
    setAnswers({});
    setExamState('instructions');
  }

  switch (examState) {
    case 'instructions':
      return <Instructions onStartExam={handleStartExam} />;
    
    case 'in-progress':
      return (
        <ExamUI
          answers={answers}
          setAnswers={setAnswers}
          onTimeUp={handleTimeUp}
          onReview={handleReview}
          initialQuestionIndex={editQuestionIndex}
        />
      );

    case 'review':
      return <ReviewScreen answers={answers} onEdit={handleEditAnswer} onSubmit={handleSubmit} />;

    case 'submitted':
      return (
        <div className="flex min-h-screen items-center justify-center bg-background p-4">
          <Card className="w-full max-w-md text-center">
            <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <PartyPopper className="h-10 w-10" />
                </div>
              <CardTitle className="text-2xl mt-4">Exam Submitted!</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>Your answers have been recorded. Thank you for participating.</p>
              <div className="flex flex-col gap-2">
                <Button asChild>
                    <Link href="/results">View Results</Link>
                </Button>
                <Button onClick={resetExam} variant="outline">Take Another Mock Exam</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      );
    
    case 'time-up':
       return (
        <div className="flex min-h-screen items-center justify-center bg-background p-4">
          <Card className="w-full max-w-md text-center">
            <CardHeader>
               <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-destructive text-destructive-foreground">
                    <Check className="h-10 w-10" />
                </div>
              <CardTitle className="text-2xl mt-4">Time's Up!</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>The exam time has ended. Your answers have been automatically submitted.</p>
               <div className="flex flex-col gap-2">
                 <Button asChild>
                    <Link href="/results">View Results</Link>
                 </Button>
                <Button onClick={resetExam} variant="outline">Try Again</Button>
               </div>
            </CardContent>
          </Card>
        </div>
      );
    
    default:
      return null;
  }
}
