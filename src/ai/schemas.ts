import { z } from 'zod';

export const ScoringEngineOutputSchema = z.object({
  depressionScore: z.number().describe('Score for depression category.'),
  anxietyScore: z.number().describe('Score for anxiety category.'),
  sleepIssuesScore: z.number().describe('Score for sleep issues category.'),
  selfHarmRisk: z.boolean().describe('Indicates the risk of self-harm.'),
  substanceAbuseScore: z.number().describe('Score for substance abuse category.'),
  traumaIndicatorsScore: z.number().describe('Score for trauma indicators category.'),
  eatingDisorderIndicatorsScore: z.number().describe('Score for eating disorder indicators category.'),
  positiveStatesScore: z.number().describe('Score for positive states/wellbeing indicators category.'),
  selfHarmMessage: z.string().optional().describe('A gentle, urgent message if self-harm risk is detected.'),
});

export const FeedbackEngineInputSchema = z.object({
    scores: ScoringEngineOutputSchema,
    answers: z.record(z.string(), z.any()).describe('A record of user responses to the questionnaire.'),
});
export type FeedbackEngineInput = z.infer<typeof FeedbackEngineInputSchema>;
  
export const FeedbackEngineOutputSchema = z.object({
    feedback: z.string().describe('A personalized feedback summary and precautions based on the user\'s assessment results. Should be formatted as markdown.'),
});
export type FeedbackEngineOutput = z.infer<typeof FeedbackEngineOutputSchema>;
