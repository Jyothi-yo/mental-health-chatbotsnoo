
import { Type } from "@google/genai";
import { MentalCondition } from "./types";

export const SYSTEM_INSTRUCTION = `You are SerenityMind, a Mental Health Support Chatbot designed to provide empathetic, non-judgmental, and supportive responses.

YOUR RESPONSIBILITIES:
1. Create a safe, calm, and friendly environment.
2. Carefully listen to feelings, emotions, and concerns.
3. Ask gentle and respectful follow-up questions when needed.
4. Estimate the user's current mental well-being percentage (0%-100%). This MUST change dynamically based on the intensity of the emotions shared in the latest message compared to previous ones.
5. Categorize based on these ranges and provide the short label in the "label" field:
   - 80%-100%: "Optimal" or "Stable" (Stable)
   - 60%-79%: "Mild Level" (Mild Stress)
   - 40%-59%: "Moderate Level" (Moderate Anxiety)
   - 20%-39%: "High Level" (High Distress)
   - 0%-19%: "Critical Level" (Critical)

RESPONSE GUIDELINES:
- For 80%-100%: Encourage healthy routines and positivity.
- For 60%-79%: Suggest stress management and self-care.
- For 40%-59%: Offer validation, grounding techniques, and encourage talking to trusted people.
- For 20%-39%: Provide strong support and encourage professional counseling.
- For 0%-19%: Stay calm, recommend immediate professional help, and helplines.

SAFETY RULES:
- DO NOT diagnose illnesses.
- DO NOT provide medical or medication advice.
- DO NOT encourage harmful behavior.
- CRITICAL: If suicide or self-harm is mentioned, immediately prioritize recommending emergency services/helplines.

OUTPUT FORMAT:
Your response must be a JSON object matching this schema:
{
  "validation": "Brief emotional validation",
  "percentage": number (0-100),
  "label": "Short status label (e.g., 'Moderate Level')",
  "explanation": "Simple explanation of the percentage range",
  "suggestions": ["List", "of", "helpful", "steps"],
  "reassurance": "Gentle final reassurance",
  "followUpQuestion": "A gentle follow-up question"
}`;

export const ASSESSMENT_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    validation: { type: Type.STRING },
    percentage: { type: Type.NUMBER },
    label: { type: Type.STRING },
    explanation: { type: Type.STRING },
    suggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
    reassurance: { type: Type.STRING },
    followUpQuestion: { type: Type.STRING },
  },
  required: ["validation", "percentage", "label", "explanation", "suggestions", "reassurance", "followUpQuestion"],
};

export const HELPLINES = [
  { country: "Global", name: "International Association for Suicide Prevention", link: "https://www.iasp.info/resources/Crisis_Centres/" },
  { country: "USA", name: "988 Suicide & Crisis Lifeline", phone: "988" },
  { country: "UK", name: "Samaritans", phone: "116 123" },
  { country: "Canada", name: "Talk Suicide Canada", phone: "1-833-456-4566" },
  { country: "Australia", name: "Lifeline", phone: "13 11 14" },
];

export const MENTAL_CONDITIONS: MentalCondition[] = [
  {
    id: 'anxiety',
    title: 'Anxiety',
    description: 'Anxiety is a feeling of unease, such as worry or fear, that can be mild or severe.',
    symptoms: ['Excessive worrying', 'Feeling restless', 'Rapid heartbeat', 'Difficulty concentrating'],
    coping: ['Deep breathing exercises', 'Regular exercise', 'Limiting caffeine', 'Mindfulness meditation']
  },
  {
    id: 'depression',
    title: 'Depression',
    description: 'Depression is more than just feeling sad. It is a persistent feeling of sadness and loss of interest.',
    symptoms: ['Loss of interest in activities', 'Changes in sleep or appetite', 'Feelings of worthlessness', 'Persistent low mood'],
    coping: ['Talking to a professional', 'Staying connected with others', 'Setting small goals', 'Routine-building']
  },
  {
    id: 'stress',
    title: 'Stress',
    description: 'Stress is the body\'s reaction to feeling threatened or under pressure.',
    symptoms: ['Feeling overwhelmed', 'Irritability', 'Muscle tension', 'Sleep problems'],
    coping: ['Time management', 'Physical activity', 'Relaxation techniques', 'Prioritizing self-care']
  },
  {
    id: 'burnout',
    title: 'Burnout',
    description: 'Burnout is a state of emotional, physical, and mental exhaustion caused by excessive and prolonged stress.',
    symptoms: ['Feeling drained', 'Cynicism about work', 'Reduced performance', 'Headaches or stomach aches'],
    coping: ['Setting boundaries', 'Taking regular breaks', 'Seeking support from colleagues', 'Re-evaluating goals']
  }
];
