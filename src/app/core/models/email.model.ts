export enum EmailType {
  TechnicalInterview = 'technical_interview',
  ManagerInterview = 'manager_interview',
  HRInterview = 'hr_interview',
  Rejection = 'rejection',
  Shortlisted = 'shortlisted',
  Selected = 'selected',
  Reschedule = 'reschedule'
}

export enum EmailStatus {
  Draft = 'draft',
  Approved = 'approved',
  Sent = 'sent',
  Failed = 'failed'
}

export interface EmailDraft {
  id: number;
  candidateId: number;
  candidateName: string;
  candidateEmail: string;
  type: EmailType;
  subject: string;
  body: string;
  status: EmailStatus;
  createdBy: number;
  approvedBy?: number;
  sentAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface EmailDraftUpdateRequest {
  subject?: string;
  body?: string;
  status?: EmailStatus;
}

export interface EmailListResponse {
  emails: EmailDraft[];
  total: number;
  page: number;
  pageSize: number;
}

export interface EmailFilters {
  type?: EmailType;
  status?: EmailStatus;
  candidateId?: number;
  page?: number;
  pageSize?: number;
}
