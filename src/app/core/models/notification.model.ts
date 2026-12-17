export enum NotificationType {
  ResumeAnalysisCompleted = 'resume_analysis_completed',
  CandidateShortlisted = 'candidate_shortlisted',
  InterviewScheduled = 'interview_scheduled',
  FeedbackPending = 'feedback_pending',
  NextRoundTriggered = 'next_round_triggered',
  EmailDraftReady = 'email_draft_ready',
  InterviewRescheduled = 'interview_rescheduled'
}

export interface Notification {
  id: number;
  userId: number;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  link?: string;
  createdAt: string;
}

export interface NotificationListResponse {
  notifications: Notification[];
  total: number;
  unreadCount: number;
}
