export interface DashboardSummary {
  totalJobs: number;
  totalResumes: number;
  candidatesAnalyzed: number;
  shortlistedCandidates: number;
  interviewsScheduled: number;
  candidatesInTechnicalRound: number;
  candidatesInManagerRound: number;
  selectedCandidates: number;
  rejectedCandidates: number;
}

export interface MatchDistribution {
  range: string;
  count: number;
  percentage: number;
}

export interface PipelineStage {
  stage: string;
  count: number;
}

export interface DashboardData {
  summary: DashboardSummary;
  matchDistribution: MatchDistribution[];
  interviewPipeline: PipelineStage[];
}
