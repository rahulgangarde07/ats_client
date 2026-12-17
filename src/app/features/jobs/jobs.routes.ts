import { Routes } from '@angular/router';

export const JOBS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./job-list/job-list.component').then(m => m.JobListComponent)
  },
  {
    path: 'create',
    loadComponent: () => import('./job-form/job-form.component').then(m => m.JobFormComponent)
  },
  {
    path: ':id',
    loadComponent: () => import('./job-detail/job-detail.component').then(m => m.JobDetailComponent)
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./job-form/job-form.component').then(m => m.JobFormComponent)
  }
];
