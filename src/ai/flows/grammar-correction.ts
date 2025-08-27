// Grammar correction tool using Genkit for text improvement in subjective exam questions.

'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing grammar correction suggestions.
 *
 * - grammarCorrection - A function that takes text as input and returns grammar-corrected text.
 * - GrammarCorrectionInput - The input type for the grammarCorrection function.
 * - GrammarCorrectionOutput - The output type for the grammarCorrection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GrammarCorrectionInputSchema = z.object({
  text: z.string().describe('The text to be grammar corrected.'),
});
export type GrammarCorrectionInput = z.infer<typeof GrammarCorrectionInputSchema>;

const GrammarCorrectionOutputSchema = z.object({
  correctedText: z.string().describe('The grammar-corrected text.'),
});
export type GrammarCorrectionOutput = z.infer<typeof GrammarCorrectionOutputSchema>;

export async function grammarCorrection(input: GrammarCorrectionInput): Promise<GrammarCorrectionOutput> {
  return grammarCorrectionFlow(input);
}

const grammarCorrectionPrompt = ai.definePrompt({
  name: 'grammarCorrectionPrompt',
  input: {schema: GrammarCorrectionInputSchema},
  output: {schema: GrammarCorrectionOutputSchema},
  prompt: `You are a grammar correction tool. Please correct the grammar of the following text:

{{{text}}}

Return only the corrected text.`,
});

const grammarCorrectionFlow = ai.defineFlow(
  {
    name: 'grammarCorrectionFlow',
    inputSchema: GrammarCorrectionInputSchema,
    outputSchema: GrammarCorrectionOutputSchema,
  },
  async input => {
    const {output} = await grammarCorrectionPrompt(input);
    return output!;
  }
);
