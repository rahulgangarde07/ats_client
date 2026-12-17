export enum QuestionDifficulty {
  Easy = 'easy',
  Medium = 'medium',
  Hard = 'hard'
}

export interface InterviewQuestion {
  id: number;
  interviewId: number;
  question: string;
  category: string;
  difficulty: QuestionDifficulty;
  expectedSkills: string[];
  isAsked: boolean;
  notes?: string;
  order: number;
}

export interface InterviewQuestionsResponse {
  questions: InterviewQuestion[];
  interviewId: number;
  generatedAt: string;
}

export interface QuestionUpdateRequest {
  question?: string;
  category?: string;
  difficulty?: QuestionDifficulty;
  expectedSkills?: string[];
  isAsked?: boolean;
  notes?: string;
}

export interface QuestionCreateRequest {
  interviewId: number;
  question: string;
  category: string;
  difficulty: QuestionDifficulty;
  expectedSkills: string[];
}
