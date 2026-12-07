import type { ScoringEngineOutput } from '@/ai/flows/generate-scoring-engine';

export type QuestionCategory =
  | 'Depression'
  | 'Anxiety'
  | 'Sleep Issues'
  | 'Self-harm Risk'
  | 'Substance Abuse'
  | 'Trauma Indicators'
  | 'Eating Disorder Indicators'
  | 'Positive States';

export type QuestionType = 'likert' | 'yes-no';

export interface Question {
  id: string;
  category: QuestionCategory;
  text: string;
  type: QuestionType;
}

export type Answers = Record<string, string>;

export interface ReportData {
  id: string;
  date: number;
  scores: ScoringEngineOutput;
  answers: Answers;
}
