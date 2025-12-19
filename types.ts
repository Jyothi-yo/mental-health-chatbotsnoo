
export enum MentalState {
  STABLE = 'Emotionally Stable / Mentally Healthy',
  MILD_STRESS = 'Mild Stress or Occasional Emotional Discomfort',
  MODERATE_ANXIETY = 'Moderate Anxiety, Overthinking, or Emotional Distress',
  HIGH_DISTRESS = 'High Emotional Distress, Possible Depression Symptoms',
  CRITICAL = 'Critical Mental Health Concern'
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  assessment?: MentalAssessment;
  timestamp: number;
}

export interface MentalAssessment {
  validation: string;
  percentage: number;
  label: string;
  explanation: string;
  suggestions: string[];
  reassurance: string;
  followUpQuestion: string;
}

export interface MentalCondition {
  id: string;
  title: string;
  description: string;
  symptoms: string[];
  coping: string[];
}

export interface AppState {
  messages: ChatMessage[];
  lastAssessment: MentalAssessment | null;
  isLoading: boolean;
  isEmergencyModalOpen: boolean;
  isBreathingModalOpen: boolean;
  isConditionModalOpen: boolean;
  selectedCondition: MentalCondition | null;
}
