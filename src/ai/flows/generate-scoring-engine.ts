'use server';

/**
 * @fileOverview A Genkit flow for generating a scoring engine for mental health assessment.
 *
 * - generateScores - A function that takes user responses and generates scores for each mental health category.
 * - ScoringEngineInput - The input type for the generateScores function.
 * - ScoringEngineOutput - The return type for the generateScores function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { ScoringEngineOutputSchema } from '@/ai/schemas';

const ScoringEngineInputSchema = z.object({
  responses: z.record(z.string(), z.any()).describe('A record of user responses to the questionnaire.'),
});
export type ScoringEngineInput = z.infer<typeof ScoringEngineInputSchema>;

export type ScoringEngineOutput = z.infer<typeof ScoringEngineOutputSchema>;

export async function generateScores(input: ScoringEngineInput): Promise<ScoringEngineOutput> {
  return generateScoresFlow(input);
}

const scoringEnginePrompt = ai.definePrompt({
  name: 'scoringEnginePrompt',
  input: {schema: ScoringEngineInputSchema},
  output: {schema: ScoringEngineOutputSchema},
  prompt: `You are an AI expert in mental health assessment.

You will receive user responses to a mental health questionnaire. Your task is to analyze these responses and generate scores for different mental health categories.

Categories:
- Depression
- Anxiety
- Sleep Issues
- Self-harm Risk
- Substance Abuse
- Trauma Indicators
- Eating Disorder Indicators
- Positive States / Wellbeing Indicators

For each category, generate a score based on the responses. The score should reflect the severity of the symptoms or indicators related to that category.

If the responses indicate a risk of self-harm, set the selfHarmRisk field to true and provide a gentle, urgent message in the selfHarmMessage field, without providing any harmful details or instructions. Provide a clear safety recommendation to seek help.

Responses: {{{responses}}}

Output the scores and self-harm risk assessment in the following JSON format: {
    "depressionScore": number,
    "anxietyScore": number,
    "sleepIssuesScore": number,
    "selfHarmRisk": boolean,
    "substanceAbuseScore": number,
    "traumaIndicatorsScore": number,
    "eatingDisorderIndicatorsScore": number,
    "positiveStatesScore": number,
    "selfHarmMessage": string (only if selfHarmRisk is true)
  }
`,
});

const generateScoresFlow = ai.defineFlow(
  {
    name: 'generateScoresFlow',
    inputSchema: ScoringEngineInputSchema,
    outputSchema: ScoringEngineOutputSchema,
  },
  async input => {
    const {output} = await scoringEnginePrompt(input);
    return output!;
  }
);
