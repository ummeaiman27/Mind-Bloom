import type { QuestionCategory } from "./types";
import { Frown, Annoyed, Bed, HeartCrack, Wine, ShieldAlert, Utensils, Smile } from "lucide-react";

export const getScoreLevel = (score: number): 'Low' | 'Moderate' | 'High' => {
  if (score <= 5) return 'Low';
  if (score <= 10) return 'Moderate';
  return 'High';
};

export const getLevelClass = (level: 'Low' | 'Moderate' | 'High') => {
  switch (level) {
    case 'Low':
      return 'text-green-600 bg-green-100';
    case 'Moderate':
      return 'text-yellow-600 bg-yellow-100';
    case 'High':
      return 'text-red-600 bg-red-100';
  }
};

export const CATEGORY_DETAILS: Record<QuestionCategory, {
    icon: React.FC<React.SVGProps<SVGSVGElement>>;
    explanation: string;
    tips?: {
        low?: string[];
        moderate: string[];
        high: string[];
    }
}> = {
    'Depression': {
        icon: Frown,
        explanation: "Reflects feelings of sadness, loss of interest, and other symptoms associated with depression.",
        tips: {
            moderate: ["Try to maintain a daily routine.", "Stay connected with friends and family.", "Engage in gentle physical activity, like a short walk."],
            high: ["It's strongly recommended to speak with a mental health professional.", "Share your feelings with a trusted person.", "Focus on small, achievable tasks each day to build momentum."]
        }
    },
    'Anxiety': {
        icon: Annoyed,
        explanation: "Measures feelings of nervousness, worry, and physical symptoms of anxiety.",
        tips: {
            moderate: ["Practice grounding exercises, like focusing on your five senses.", "Consider reducing caffeine intake.", "Try mindfulness or simple breathing exercises."],
            high: ["Seeking support from a therapist can be very effective for managing high anxiety.", "Create a 'worry time' to contain anxious thoughts to a specific period.", "Ensure you are getting enough rest."]
        }
    },
    'Sleep Issues': {
        icon: Bed,
        explanation: "Indicates difficulties with sleep quality, duration, or restfulness.",
        tips: {
            moderate: ["Establish a consistent sleep schedule, even on weekends.", "Create a relaxing bedtime routine.", "Avoid screens (phones, TVs) at least an hour before bed."],
            high: ["Discussing your sleep patterns with a doctor or specialist could be beneficial.", "Ensure your bedroom is dark, quiet, and cool.", "Avoid large meals, caffeine, and alcohol before bedtime."]
        }
    },
    'Self-harm Risk': {
        icon: HeartCrack,
        explanation: "Flags any thoughts or behaviors related to self-harm. This is a serious indicator.",
    },
    'Substance Abuse': {
        icon: Wine,
        explanation: "Looks at patterns of alcohol or drug use that may be problematic.",
        tips: {
            moderate: ["Consider tracking your usage to become more aware of patterns.", "Explore alternative coping strategies for stress.", "Talk to a friend or family member about your concerns."],
            high: ["Support groups (like AA, NA, or SMART Recovery) can be very helpful.", "Speaking with a counselor or doctor is a crucial step.", "Identify triggers that lead to substance use and plan how to manage them."]
        }
    },
    'Trauma Indicators': {
        icon: ShieldAlert,
        explanation: "Suggests the presence of symptoms that can follow a traumatic event.",
        tips: {
            moderate: ["Practice grounding techniques when you feel distressed.", "Focus on creating a safe and predictable environment for yourself.", "Journaling can be a private way to process feelings."],
            high: ["It is highly recommended to seek a therapist trained in trauma-informed care.", "Building a strong support system is key.", "Be patient and compassionate with yourself through the healing process."]
        }
    },
    'Eating Disorder Indicators': {
        icon: Utensils,
        explanation: "Highlights concerns related to eating patterns, body image, and control.",
        tips: {
            moderate: ["Focus on eating regular, balanced meals.", "Challenge negative thoughts about your body or food.", "Unfollow social media accounts that make you feel bad about yourself."],
            high: ["Please consider speaking with a doctor or a specialist in eating disorders.", "Avoid restrictive dieting.", "A registered dietitian can help you develop a healthy relationship with food."]
        }
    },
    'Positive States': {
        icon: Smile,
        explanation: "Reflects your level of optimism, cheerfulness, and interest in life.",
        tips: {
            low: ["Try to incorporate small, enjoyable activities into your day.", "Practice gratitude by noting three things you're thankful for.", "Connect with something that gives you a sense of purpose."],
            moderate: ["Continue to nurture these positive feelings.", "Challenge yourself with a new hobby or interest.", "Share your positivity with others."],
            high: ["It's wonderful that you're experiencing a high level of well-being. Keep investing in activities and relationships that bring you joy and fulfillment."]
        }
    }
};