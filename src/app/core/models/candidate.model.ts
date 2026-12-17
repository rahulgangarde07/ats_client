export enum CandidateStage {
  Applied = 'applied',
  Analyzed = 'analyzed',
  Shortlisted = 'shortlisted',
  TechnicalRound = 'technical_round',
  ManagerRound = 'manager_round',
  HRRound = 'hr_round',
  FinalRound = 'final_round',
  Selected = 'selected',
  Rejected = 'rejected'
}

export enum CandidateStatus {
  Active = 'active',
  OnHold = 'on_hold',
  Withdrawn = 'withdrawn',
  Rejected = 'rejected',
  Selected = 'selected'
}

export interface Candidate {
  id: number;
  name: string;
  email: string;
  phone?: string;
  location?: string;
  experience: number;
  currentRole?: string;
  skills: string[];
  education?: string;
  certifications?: string[];
  matchScore: number;
  stage: CandidateStage;
  status: CandidateStatus;
  jobId: number;
  jobTitle?: string;
  resumeUrl?: string;
  appliedDate: string;
  updatedAt: string;
}

export interface CandidateListResponse {
  candidates: Candidate[];
  total: number;
  page: number;
  pageSize: number;
}

export interface CandidateFilters {
  matchScoreMin?: number;
  matchScoreMax?: number;
  skills?: string[];
  experience?: number;
  location?: string;
  jobId?: number;
  stage?: CandidateStage;
  status?: CandidateStatus;
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface CandidateBulkAction {
  candidateIds: number[];
  action: 'shortlist' | 'reject' | 'schedule_interview' | 'move_next_stage' | 'send_email';
  data?: Record<string, unknown>;
}

export interface CandidateTimeline {
  id: number;
  candidateId: number;
  action: string;
  description: string;
  performedBy: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}
