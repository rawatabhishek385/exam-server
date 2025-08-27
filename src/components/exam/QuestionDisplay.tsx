import { Question } from '@/lib/exam-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { GrammarTool } from './GrammarTool';

interface QuestionDisplayProps {
  question: Question;
  answer: string;
  onAnswerChange: (answer: string) => void;
}

export function QuestionDisplay({ question, answer, onAnswerChange }: QuestionDisplayProps) {
  const renderAnswerInput = () => {
    switch (question.type) {
      case 'mcq':
      case 'true-false':
        return (
          <RadioGroup value={answer} onValueChange={onAnswerChange} className="space-y-2">
            {question.options?.map((option, index) => (
              <div key={index} className="flex items-center space-x-2 rounded-md border p-3 hover:bg-muted/50">
                <RadioGroupItem value={option} id={`${question.id}-${index}`} />
                <Label htmlFor={`${question.id}-${index}`} className="flex-1 cursor-pointer text-base">
                  {option}
                </Label>
              </div>
            ))}
          </RadioGroup>
        );
      case 'fill-in-the-blanks':
        return (
          <Input
            type="text"
            value={answer}
            onChange={(e) => onAnswerChange(e.target.value)}
            placeholder="Type your answer here..."
            className="text-base"
          />
        );
      case 'short-answer':
        return (
          <GrammarTool
            value={answer}
            onChange={onAnswerChange}
            placeholder="Your answer (approx. 50 words)..."
          />
        );
      case 'long-answer':
        return (
          <GrammarTool
            value={answer}
            onChange={onAnswerChange}
            placeholder="Your answer (100-120 words)..."
          />
        );
      default:
        return null;
    }
  };

  return (
    <Card className="w-full shadow-md">
      <CardHeader>
        <div className="flex justify-between items-start">
            <CardTitle className="text-xl font-headline pr-4">Question {question.id}</CardTitle>
            <p className="flex-shrink-0 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                {question.marks} {question.marks > 1 ? 'Marks' : 'Mark'}
            </p>
        </div>
        <CardDescription className="pt-4 text-lg text-foreground">
          {question.question}
        </CardDescription>
      </CardHeader>
      <CardContent>{renderAnswerInput()}</CardContent>
    </Card>
  );
}
