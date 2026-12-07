'use server';

/**
 * @fileOverview A Genkit flow for extracting text from a medical report image and suggesting medications.
 *
 * - extractReportInfo - A function that handles the OCR and medication suggestion process.
 * - ReportAnalysisInput - The input type for the extractReportInfo function.
 * - ReportAnalysisOutput - The return type for the extractReportInfo function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const ReportAnalysisInputSchema = z.object({
  reportImage: z
    .string()
    .describe(
      "An image of a patient's medical report, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ReportAnalysisInput = z.infer<typeof ReportAnalysisInputSchema>;

const ReportAnalysisOutputSchema = z.object({
  extractedText: z.string().describe("The full text extracted from the medical report image using OCR."),
  suggestedMedicines: z.array(z.string()).describe("A list of suggested medicine names based on the extracted text. This is not a prescription."),
});
export type ReportAnalysisOutput = z.infer<typeof ReportAnalysisOutputSchema>;

export async function extractReportInfo(input: ReportAnalysisInput): Promise<ReportAnalysisOutput> {
  return extractReportInfoFlow(input);
}

const reportAnalysisPrompt = ai.definePrompt({
  name: 'reportAnalysisPrompt',
  input: { schema: ReportAnalysisInputSchema },
  output: { schema: ReportAnalysisOutputSchema },
  prompt: `You are an expert medical AI assistant. Your task is to analyze an image of a patient's medical report.

1.  **Extract Text**: First, perform Optical Character Recognition (OCR) to extract all text from the provided image.
2.  **Suggest Medications**: Based on the extracted text (diagnoses, symptoms, findings), suggest a list of potential medications that a doctor might consider.
    - Analyze the context carefully.
    - Provide generic or common brand names.
    - Do not invent medications.
    - If the report is unclear or provides no basis for suggestion, return an empty array for suggestedMedicines.

Image of the report is attached.

{{media url=reportImage}}

This is a tool to assist a qualified doctor. The output is a suggestion, not a prescription.
`,
});

const extractReportInfoFlow = ai.defineFlow(
  {
    name: 'extractReportInfoFlow',
    inputSchema: ReportAnalysisInputSchema,
    outputSchema: ReportAnalysisOutputSchema,
  },
  async (input) => {
    const { output } = await reportAnalysisPrompt(input);
    return output!;
  }
);
