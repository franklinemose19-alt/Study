export interface User {
  id: string;
  email: string;
  full_name: string;
  campus: string;
  course_name: string;
  year_of_study: number;
  semester: number;
  avatar_url?: string;
  plan: 'free' | 'lite' | 'plus' | 'pro' | 'semester';
  plan_expires_at?: string;
  wallet_balance_kes: number;
  created_at: string;
}

export interface Unit {
  id: string;
  user_id: string;
  name: string;
  code: string;
  course_name: string;
  semester: number;
  year_of_study: number;
  is_active: boolean;
  created_at: string;
}

export interface Question {
  id: string;
  type: 'mcq' | 'short_answer' | 'essay' | 'true_false';
  question: string;
  options?: string[];
  correct_answer: string;
  explanation: string;
  marks: number;
  difficulty: 'easy' | 'medium' | 'hard';
  topic: string;
}

export interface Quiz {
  id: string;
  user_id: string;
  source_type: 'lecture' | 'document' | 'past_paper' | 'mixed';
  source_id: string;
  unit_id: string;
  title: string;
  questions: Question[];
  total_questions: number;
  created_at: string;
}

export interface Lecture {
  id: string;
  user_id: string;
  unit_id: string;
  title: string;
  topic?: string;
  audio_url?: string;
  duration_seconds?: number;
  status: 'pending' | 'processing' | 'ready' | 'failed';
  processing_stage?: 'transcribing' | 'summarizing' | 'generating_quiz' | 'done';
  transcript?: string;
  summary?: string;
  key_points?: string[];
  revision_notes?: string;
  quiz_id?: string;
  narration_url?: string;
  ai_topics?: string[];
  created_at: string;
}
