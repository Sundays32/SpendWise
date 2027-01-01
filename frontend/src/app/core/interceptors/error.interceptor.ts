
import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {

      const isLoginRequest = req.url.includes('/auth/login');
      const isRegisterRequest = req.url.includes('/auth/register');

      switch (error.status) {

        case 0:
          console.error('Network error. Unable to connect to SpendWise API.');
          break;

        case 400:
          console.error('Bad request:', error.error);
          break;

        case 401:
          // Invalid login credentials should be handled by LoginComponent.
          if (!isLoginRequest && !isRegisterRequest) {
            authService.logout();
            router.navigate(['/auth/login']);
          }
          break;

        case 403:
          console.error('Access forbidden.');
          break;

        case 404:
          console.error('Requested resource not found.');
          break;

        case 500:
          console.error('Internal server error.');
          break;

        default:
          console.error('An unexpected API error occurred:', error);
          break;
      }

      // Pass the original error back to the calling component/service.
      return throwError(() => error);
    })
  );
};
