import { Routes } from '@angular/router';

export const EMAILS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./email-list/email-list.component').then(m => m.EmailListComponent)
  }
];
