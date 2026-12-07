import { config } from 'dotenv';
config();

import '@/ai/flows/generate-scoring-engine.ts';
import '@/ai/flows/generate-feedback-flow.ts';
import '@/ai/flows/extract-report-flow.ts';
import '@/ai/schemas';
