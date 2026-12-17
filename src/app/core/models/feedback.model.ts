export enum Recommendation {
  StrongHire = 'strong_hire',
  Hire = 'hire',
  Hold = 'hold',
  Reject = 'reject'
}

export interface InterviewFeedback {
  id: number;
  interviewId: number;
  candidateId: number;
  interviewerId: number;
  interviewerName: string;
  round: string;
  technicalSkills: number;
  problemSolving: number;
  communication: number;
  codingSkills: number;
  domainKnowledge: number;
  overallScore: number;
  strengths: string;
  weaknesses: string;
  recommendation: Recommendation;
  additionalComments?: string;
  nextAction?: string;
  nextRound?: string;
  submittedAt: string;
}

export interface FeedbackSubmitRequest {
  interviewId: number;
  candidateId: number;
  technicalSkills: number;
  problemSolving: number;
  communication: number;
  codingSkills: number;
  domainKnowledge: number;
  overallScore: number;
  strengths: string;
  weaknesses: string;
  recommendation: Recommendation;
  additionalComments?: string;
}

export interface FeedbackResponse {
  feedback: InterviewFeedback;
  nextAction: string;
  nextRound?: string;
}
