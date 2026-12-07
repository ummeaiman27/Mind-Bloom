'use server';

/**
 * @fileOverview A Genkit flow for generating personalized feedback based on a mental health assessment.
 *
 * - generateFeedback - A function that takes user scores and answers to generate a feedback report.
 * - FeedbackEngineInput - The input type for the generateFeedback function.
 * - FeedbackEngineOutput - The return type for the generateFeedback function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import {
  FeedbackEngineInputSchema,
  type FeedbackEngineInput,
  FeedbackEngineOutputSchema,
  type FeedbackEngineOutput,
} from '@/ai/schemas';

export { type FeedbackEngineInput, type FeedbackEngineOutput };

export async function generateFeedback(input: FeedbackEngineInput): Promise<FeedbackEngineOutput> {
  return generateFeedbackFlow(input);
}

const feedbackEnginePrompt = ai.definePrompt({
  name: 'feedbackEnginePrompt',
  input: { schema: FeedbackEngineInputSchema },
  output: { schema: FeedbackEngineOutputSchema },
  prompt: `You are a compassionate and insightful AI mental health assistant. Your role is to provide a supportive and informative summary based on a user's self-assessment. This is not a diagnosis.

You will receive the user's scores for various categories and their specific answers. Based on this, generate a personalized feedback report in markdown format.

The report should:
1.  Start with a warm and encouraging tone.
2.  Provide an overall summary of the user's emotional landscape based on their scores.
3.  Highlight areas where the user seems to be doing well (e.g., high "Positive States" score).
4.  Gently point out areas that might need attention (e.g., high "Anxiety" or "Depression" scores), referencing their answers to provide context without being clinical.
5.  Provide actionable, gentle "Precautions" or "Next Steps". This should include suggestions for self-care, things to be mindful of, and a strong recommendation to consult a healthcare professional for a proper evaluation, especially if scores are high or self-harm risk is noted.
6.  Maintain a supportive, non-judgmental, and empowering tone throughout.
7.  Do not use overly clinical language. Frame it as observations and suggestions for self-reflection.

Scores: {{{scores}}}
Answers: {{{answers}}}

Generate the feedback summary.
`,
});

const generateFeedbackFlow = ai.defineFlow(
  {
    name: 'generateFeedbackFlow',
    inputSchema: FeedbackEngineInputSchema,
    outputSchema: FeedbackEngineOutputSchema,
  },
  async (input) => {
    const { output } = await feedbackEnginePrompt(input);
    return output!;
  }
);
