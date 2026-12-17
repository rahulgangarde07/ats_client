import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const snackBar = inject(MatSnackBar);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let message = 'An unexpected error occurred';

      switch (error.status) {
        case 0:
          message = 'Unable to connect to the server. Please check your network.';
          break;
        case 400:
          message = error.error?.message || 'Invalid request. Please check your input.';
          break;
        case 401:
          message = 'Your session has expired. Please log in again.';
          break;
        case 403:
          message = 'You do not have permission to perform this action.';
          break;
        case 404:
          message = error.error?.message || 'The requested resource was not found.';
          break;
        case 409:
          message = error.error?.message || 'A conflict occurred. Please try again.';
          break;
        case 422:
          message = error.error?.message || 'Validation failed. Please check your input.';
          break;
        case 500:
          message = 'A server error occurred. Please try again later.';
          break;
        default:
          message = error.error?.message || message;
      }

      snackBar.open(message, 'Close', {
        duration: 5000,
        panelClass: ['error-snackbar'],
        horizontalPosition: 'end',
        verticalPosition: 'top'
      });

      return throwError(() => error);
    })
  );
};
