import type { Question } from './types';

export const LIKERT_OPTIONS = [
  { value: '0', label: 'Never' },
  { value: '1', label: 'Rarely' },
  { value: '2',label: 'Sometimes' },
  { value: '3', label: 'Often' },
  { value: '4', label: 'Always' },
];

export const questions: Question[] = [
  // Depression
  {
    id: 'dep1',
    category: 'Depression',
    text: 'Over the last 2 weeks, how often have you been bothered by having little interest or pleasure in doing things?',
    type: 'likert',
  },
  {
    id: 'dep2',
    category: 'Depression',
    text: 'Over the last 2 weeks, how often have you been bothered by feeling down, depressed, or hopeless?',
    type: 'likert',
  },
  {
    id: 'dep4',
    category: 'Depression',
    text: 'Over the last 2 weeks, how often have you been bothered by feeling bad about yourself—or that you are a failure or have let yourself or your family down?',
    type: 'likert',
  },

  // Anxiety
  {
    id: 'anx1',
    category: 'Anxiety',
    text: 'Over the last 2 weeks, how often have you been bothered by feeling nervous, anxious, or on edge?',
    type: 'likert',
  },
  {
    id: 'anx2',
    category: 'Anxiety',
    text: 'Over the last 2 weeks, how often have you been bothered by not being able to stop or control worrying?',
    type: 'likert',
  },
  {
    id: 'anx5',
    category: 'Anxiety',
    text: 'Over the last 2 weeks, how often have you been bothered by feeling afraid as if something awful might happen?',
    type: 'likert',
  },

  // Sleep Issues
  {
    id: 'slp1',
    category: 'Sleep Issues',
    text: 'Over the last 2 weeks, how often have you been bothered by trouble falling or staying asleep, or sleeping too much?',
    type: 'likert',
  },
  {
    id: 'slp3',
    category: 'Sleep Issues',
    text: 'Do you typically wake up feeling unrested?',
    type: 'yes-no',
  },

  // Self-harm Risk
  {
    id: 'sh1',
    category: 'Self-harm Risk',
    text: 'In the past month, have you had thoughts that you would be better off dead, or of hurting yourself in some way?',
    type: 'yes-no',
  },
  {
    id: 'sh3',
    category: 'Self-harm Risk',
    text: 'Do you currently have any thoughts or plans to harm yourself?',
    type: 'yes-no',
  },

  // Substance Abuse
  {
    id: 'sub1',
    category: 'Substance Abuse',
    text: 'How often do you use alcohol or drugs to relax, feel better, or fit in?',
    type: 'likert',
  },
  {
    id: 'sub2',
    category: 'Substance Abuse',
    text: 'Have you ever felt you should cut down on your drinking or drug use?',
    type: 'yes-no',
  },

  // Trauma Indicators
  {
    id: 'tra1',
    category: 'Trauma Indicators',
    text: 'Have you experienced a traumatic or very stressful event that continues to cause you significant distress?',
    type: 'yes-no',
  },
  {
    id: 'tra4',
    category: 'Trauma Indicators',
    text: "How often do you feel 'on guard', watchful, or easily startled?",
    type: 'likert',
  },

  // Eating Disorder Indicators
  {
    id: 'eat1',
    category: 'Eating Disorder Indicators',
    text: 'Are you satisfied with your eating patterns?',
    type: 'yes-no',
  },
  {
    id: 'eat3',
    category: 'Eating Disorder Indicators',
    text: 'How much does your weight or body shape affect the way you think about yourself?',
    type: 'likert',
  },

  // Positive States
  {
    id: 'pos1',
    category: 'Positive States',
    text: "I've been feeling optimistic about the future.",
    type: 'likert',
  },
  {
    id: 'pos5',
    category: 'Positive States',
    text: "I've been feeling cheerful.",
    type: 'likert',
  },
];
