export enum EmploymentType {
  FullTime = 'full_time',
  PartTime = 'part_time',
  Contract = 'contract',
  Internship = 'internship',
  Freelance = 'freelance'
}

export enum JobStatus {
  Open = 'open',
  Closed = 'closed',
  OnHold = 'on_hold',
  Draft = 'draft'
}

export enum Department {
  IT = 'IT',
  Finance = 'finance',
  HR = 'hr',
  Marketing = 'marketing',
  Sales = 'sales',
  Operations = 'operations',
  Engineering = 'engineering',
  Design = 'design',
  Legal = 'legal',
  Other = 'other'
}

export interface Job {
  id: number;
  title: string;
  department: Department;
  experience: string;
  location: string;
  employmentType: EmploymentType;
  description: string;
  requiredSkills: string[];
  preferredSkills: string[];
  keywords: string[];
  education: string;
  certifications: string[];
  minimumMatchScore: number;
  interviewWorkflowId?: number;
  status: JobStatus;
  createdBy: number;
  createdAt: string;
  updatedAt: string;
  candidateCount?: number;
}

export interface JobCreateRequest {
  title: string;
  department: Department;
  experience: string;
  location: string;
  employmentType: EmploymentType;
  description: string;
  requiredSkills: string[];
  preferredSkills: string[];
  keywords: string[];
  education: string;
  certifications: string[];
  minimumMatchScore: number;
  interviewWorkflowId?: number;
}

export interface JobUpdateRequest extends Partial<JobCreateRequest> {
  status?: JobStatus;
}

export interface JobListResponse {
  jobs: Job[];
  total: number;
  page: number;
  pageSize: number;
}

export interface JobFilters {
  status?: JobStatus;
  department?: Department;
  search?: string;
  page?: number;
  pageSize?: number;
}
