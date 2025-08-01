'use server';
/**
 * @fileOverview An AI-powered lead scoring agent.
 *
 * - scoreLead - A function that handles the lead scoring process.
 * - ScoreLeadInput - The input type for the scoreLead function.
 * - ScoreLeadOutput - The return type for the scoreLead function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ScoreLeadInputSchema = z.object({
  fullName: z.string().describe('The full name of the lead.'),
  email: z.string().email().describe('The email address of the lead.'),
  phone: z.string().optional().describe('The phone number of the lead.'),
  source: z.string().optional().describe('The source of the lead (e.g., web, referral, etc.).'),
  company: z.string().optional().describe('The company the lead belongs to.'),
  notes: z.string().optional().describe('Any notes about the lead.'),
});
export type ScoreLeadInput = z.infer<typeof ScoreLeadInputSchema>;

const ScoreLeadOutputSchema = z.object({
  score: z.number().describe('A score between 0 and 1 representing the likelihood of conversion.'),
  reason: z.string().describe('The reason for the assigned score.'),
});
export type ScoreLeadOutput = z.infer<typeof ScoreLeadOutputSchema>;

export async function scoreLead(input: ScoreLeadInput): Promise<ScoreLeadOutput> {
  return scoreLeadFlow(input);
}

const prompt = ai.definePrompt({
  name: 'scoreLeadPrompt',
  input: {schema: ScoreLeadInputSchema},
  output: {schema: ScoreLeadOutputSchema},
  prompt: `You are an AI assistant that scores leads based on their profile data.

  You will receive lead information such as name, email, phone, source, company, and notes.
  Based on this information, you will generate a score between 0 and 1 representing the likelihood of conversion.
  A higher score indicates a higher likelihood of conversion.

  Also provide a reason for the score.

  Lead Information:
  Name: {{{fullName}}}
  Email: {{{email}}}
  {{#if phone}}Phone: {{{phone}}}{{/if}}
  {{#if source}}Source: {{{source}}}{{/if}}
  {{#if company}}Company: {{{company}}}{{/if}}
  {{#if notes}}Notes: {{{notes}}}{{/if}}

  Output:
  Score: <score>
  Reason: <reason>
`,
});

const scoreLeadFlow = ai.defineFlow(
  {
    name: 'scoreLeadFlow',
    inputSchema: ScoreLeadInputSchema,
    outputSchema: ScoreLeadOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
