import { Routes } from '@angular/router';

export const INTERVIEWS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./interview-list/interview-list.component').then(m => m.InterviewListComponent)
  },
  {
    path: 'schedule',
    loadComponent: () => import('./interview-schedule/interview-schedule.component').then(m => m.InterviewScheduleComponent)
  },
  {
    path: ':id',
    loadComponent: () => import('./interview-detail/interview-detail.component').then(m => m.InterviewDetailComponent)
  },
  {
    path: ':id/feedback',
    loadComponent: () => import('./interview-feedback/interview-feedback.component').then(m => m.InterviewFeedbackComponent)
  }
];
