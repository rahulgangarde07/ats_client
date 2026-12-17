export interface ResumeAnalysis {
  id: number;
  candidateId: number;
  jobId: number;
  candidateName: string;
  email: string;
  phone?: string;
  totalExperience: number;
  currentRole?: string;
  skills: string[];
  education?: string;
  certifications?: string[];
  overallMatch: number;
  skillMatch: number;
  experienceMatch: number;
  semanticMatch: number;
  matchingSkills: string[];
  missingSkills: string[];
  aiSummary: string;
  recommendation: string;
  analyzedAt: string;
}

export interface AnalysisListResponse {
  analyses: ResumeAnalysis[];
  total: number;
  page: number;
  pageSize: number;
}

export interface AnalysisFilters {
  jobId?: number;
  matchScoreMin?: number;
  matchScoreMax?: number;
  page?: number;
  pageSize?: number;
}
