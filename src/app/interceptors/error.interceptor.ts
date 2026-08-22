import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      // Extract C# RFC 7807 ProblemDetails detail property
      let detailMessage = err.error?.detail ?? 'A system error occurred. Please try again.';

      // ASP.NET Core automatic model validation returns a different
      // shape (ValidationProblemDetails) with no "detail" — instead it
      // has an "errors" dictionary of field name -> messages.
      if (err.error?.errors) {
        const messages = Object.values(err.error.errors as Record<string, string[]>).flat();
        detailMessage = messages.join(' ');
      }

      if (err.status === 401) {
        // Redirect expired or unauthenticated sessions back to login
        router.navigate(['/login']);
      } else {
        // Surface structured error to developer console / UI notification
        console.error('API Error Response:', detailMessage);
      }
      return throwError(() => err);
    })
  );
};