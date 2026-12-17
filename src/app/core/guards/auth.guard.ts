import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  // TODO: Remove this bypass when backend is ready
  // Temporarily bypassing authentication for development
  return true;

  // const authService = inject(AuthService);
  // const router = inject(Router);
  //
  // if (authService.isAuthenticated()) {
  //   return true;
  // }
  //
  // router.navigate(['/auth/login']);
  // return false;
};
