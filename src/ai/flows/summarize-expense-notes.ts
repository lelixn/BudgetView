'use server';

/**
 * @fileOverview Summarizes expense notes to provide quick insights.
 *
 * - summarizeExpenseNotes - A function that summarizes expense notes.
 * - SummarizeExpenseNotesInput - The input type for the summarizeExpenseNotes function.
 * - SummarizeExpenseNotesOutput - The return type for the summarizeExpenseNotes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeExpenseNotesInputSchema = z.object({
  notes: z
    .string()
    .describe('The expense notes to summarize.'),
});
export type SummarizeExpenseNotesInput = z.infer<typeof SummarizeExpenseNotesInputSchema>;

const SummarizeExpenseNotesOutputSchema = z.object({
  summary: z.string().describe('The summary of the expense notes.'),
});
export type SummarizeExpenseNotesOutput = z.infer<typeof SummarizeExpenseNotesOutputSchema>;

export async function summarizeExpenseNotes(input: SummarizeExpenseNotesInput): Promise<SummarizeExpenseNotesOutput> {
  return summarizeExpenseNotesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeExpenseNotesPrompt',
  input: {schema: SummarizeExpenseNotesInputSchema},
  output: {schema: SummarizeExpenseNotesOutputSchema},
  prompt: `You are an AI assistant helping users understand their spending habits.
  Summarize the following expense notes, highlighting key spending patterns and insights:

  Expense Notes: {{{notes}}}
  `,
});

const summarizeExpenseNotesFlow = ai.defineFlow(
  {
    name: 'summarizeExpenseNotesFlow',
    inputSchema: SummarizeExpenseNotesInputSchema,
    outputSchema: SummarizeExpenseNotesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
