import { Routes } from '@angular/router';

export const CANDIDATES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./candidate-list/candidate-list.component').then(m => m.CandidateListComponent)
  },
  {
    path: ':id',
    loadComponent: () => import('./candidate-detail/candidate-detail.component').then(m => m.CandidateDetailComponent)
  }
];
