import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';
import { roleGuard } from './core/guards/role.guard';
import { UserRole } from './core/models';
import { LayoutComponent } from './layout/layout.component';

export const routes: Routes = [
  {
    path: 'auth',
    canActivate: [guestGuard],
    loadChildren: () => import('./features/auth/auth.routes').then(m => m.AUTH_ROUTES)
  },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'jobs',
        loadChildren: () => import('./features/jobs/jobs.routes').then(m => m.JOBS_ROUTES)
      },
      {
        path: 'candidates',
        loadChildren: () => import('./features/candidates/candidates.routes').then(m => m.CANDIDATES_ROUTES)
      },
      {
        path: 'resumes',
        loadComponent: () => import('./features/resumes/resume-upload.component').then(m => m.ResumeUploadComponent),
        data: { roles: [UserRole.Admin, UserRole.Recruiter] },
        canActivate: [roleGuard]
      },
      {
        path: 'analysis',
        loadChildren: () => import('./features/analysis/analysis.routes').then(m => m.ANALYSIS_ROUTES)
      },
      {
        path: 'interviews',
        loadChildren: () => import('./features/interviews/interviews.routes').then(m => m.INTERVIEWS_ROUTES)
      },
      {
        path: 'workflows',
        loadComponent: () => import('./features/workflows/workflow-config.component').then(m => m.WorkflowConfigComponent),
        data: { roles: [UserRole.Admin] },
        canActivate: [roleGuard]
      },
      {
        path: 'emails',
        loadChildren: () => import('./features/emails/emails.routes').then(m => m.EMAILS_ROUTES),
        data: { roles: [UserRole.Admin, UserRole.Recruiter] },
        canActivate: [roleGuard]
      },
      {
        path: 'notifications',
        loadComponent: () => import('./features/notifications/notifications.component').then(m => m.NotificationsComponent)
      },
      {
        path: 'audit',
        loadComponent: () => import('./features/audit/audit.component').then(m => m.AuditComponent),
        data: { roles: [UserRole.Admin] },
        canActivate: [roleGuard]
      },
      {
        path: 'profile',
        loadComponent: () => import('./features/auth/profile/profile.component').then(m => m.ProfileComponent)
      }
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];
