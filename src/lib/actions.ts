'use server';

import { generateScores, type ScoringEngineInput } from '@/ai/flows/generate-scoring-engine';
import { generateFeedback } from '@/ai/flows/generate-feedback-flow';
import type { FeedbackEngineInput } from '@/ai/schemas';
import { extractReportInfo as extractReportInfoAction, type ReportAnalysisInput } from '@/ai/flows/extract-report-flow';

export async function getScores(input: ScoringEngineInput) {
  try {
    const output = await generateScores(input);
    return { success: true, data: output };
  } catch (error) {
    console.error('Error generating scores:', error);
    return { success: false, error: 'Failed to generate scores. Please try again.' };
  }
}

export async function getFeedback(input: FeedbackEngineInput) {
    try {
        const output = await generateFeedback(input);
        return { success: true, data: output };
    } catch (error) {
        console.error('Error generating feedback:', error);
        return { success: false, error: 'Failed to generate feedback. Please try again.' };
    }
}

export async function extractReportInfo(input: ReportAnalysisInput) {
  try {
    const output = await extractReportInfoAction(input);
    return { success: true, data: output };
  } catch (error) {
    console.error('Error extracting report info:', error);
    return { success: false, error: 'Failed to analyze the report image. Please try again.' };
  }
}
