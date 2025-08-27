"use client";

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { AlertCircle } from 'lucide-react';

interface ExamTimerProps {
  initialTime: number; // in seconds
  onTimeUp: () => void;
}

export function ExamTimer({ initialTime, onTimeUp }: ExamTimerProps) {
  const [timeLeft, setTimeLeft] = useState(initialTime);

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft, onTimeUp]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isLowTime = timeLeft <= 300; // 5 minutes

  return (
    <Badge 
      variant={isLowTime ? 'destructive' : 'secondary'} 
      className={cn(
        "flex items-center gap-2 rounded-md px-4 py-2 text-lg font-mono transition-colors",
        isLowTime && "animate-pulse"
      )}
    >
      {isLowTime && <AlertCircle className="h-5 w-5" />}
      <span>
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </span>
    </Badge>
  );
}
