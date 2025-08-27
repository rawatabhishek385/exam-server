"use client";

import { useState } from 'react';
import { useFormStatus } from 'react-dom';
import { grammarCorrection } from '@/ai/flows/grammar-correction';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Wand2, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface GrammarToolProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} variant="outline" size="sm">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Checking...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" /> Check Grammar
        </>
      )}
    </Button>
  );
}

export function GrammarTool({ value, onChange, placeholder }: GrammarToolProps) {
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  async function handleGrammarCheck(formData: FormData) {
    const text = formData.get('text-to-check') as string;
    if (!text || text.trim().length < 10) {
        toast({
            variant: "destructive",
            title: "Not enough text",
            description: "Please enter at least 10 characters to check grammar.",
        });
        return;
    }

    const result = await grammarCorrection({ text });
    if (result.correctedText && result.correctedText !== text) {
      setSuggestion(result.correctedText);
      setIsDialogOpen(true);
    } else {
       toast({
            title: "Grammar looks good!",
            description: "No corrections were suggested.",
        });
    }
  }

  const handleAccept = () => {
    if (suggestion) {
      onChange(suggestion);
    }
    setIsDialogOpen(false);
    setSuggestion(null);
  };

  const handleReject = () => {
    setIsDialogOpen(false);
    setSuggestion(null);
  };
  
  return (
    <div className="space-y-2">
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={5}
        className="text-base"
      />
      <form action={handleGrammarCheck}>
         <input type="hidden" name="text-to-check" value={value} />
         <SubmitButton />
      </form>

      <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Grammar Suggestion</AlertDialogTitle>
            <AlertDialogDescription>
              We found some potential improvements for your text.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="space-y-4 text-sm">
            <div>
              <p className="font-semibold text-muted-foreground">Original:</p>
              <p className="rounded-md border bg-muted p-3">{value}</p>
            </div>
            <div>
              <p className="font-semibold text-accent">Suggestion:</p>
              <p className="rounded-md border border-accent bg-accent/10 p-3 text-accent-foreground">{suggestion}</p>
            </div>
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={handleReject}>Reject</AlertDialogCancel>
            <AlertDialogAction onClick={handleAccept} className="bg-accent text-accent-foreground hover:bg-accent/90">
              Accept Suggestion
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
