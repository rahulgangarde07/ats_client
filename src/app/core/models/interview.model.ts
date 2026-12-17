export enum InterviewRound {
  Technical = 'technical',
  Manager = 'manager',
  HR = 'hr',
  Final = 'final'
}

export enum InterviewStatus {
  Scheduled = 'scheduled',
  InProgress = 'in_progress',
  Completed = 'completed',
  Cancelled = 'cancelled',
  Rescheduled = 'rescheduled',
  NoShow = 'no_show'
}

export enum InterviewType {
  InPerson = 'in_person',
  Video = 'video',
  Phone = 'phone'
}

export interface Interview {
  id: number;
  candidateId: number;
  candidateName: string;
  jobId: number;
  jobTitle: string;
  round: InterviewRound;
  interviewerId: number;
  interviewerName: string;
  date: string;
  startTime: string;
  endTime: string;
  interviewType: InterviewType;
  meetingLink?: string;
  notes?: string;
  status: InterviewStatus;
  feedbackId?: number;
  createdAt: string;
  updatedAt: string;
}

export interface InterviewScheduleRequest {
  candidateId: number;
  jobId: number;
  round: InterviewRound;
  interviewerId: number;
  date: string;
  startTime: string;
  endTime: string;
  interviewType: InterviewType;
  meetingLink?: string;
  notes?: string;
}

export interface InterviewListResponse {
  interviews: Interview[];
  total: number;
  page: number;
  pageSize: number;
}

export interface InterviewFilters {
  round?: InterviewRound;
  status?: InterviewStatus;
  interviewerId?: number;
  candidateId?: number;
  jobId?: number;
  dateFrom?: string;
  dateTo?: string;
  page?: number;
  pageSize?: number;
}
