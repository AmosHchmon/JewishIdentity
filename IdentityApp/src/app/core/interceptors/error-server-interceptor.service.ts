import { throwError as observableThrowError, Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { ExceptionHandlingService } from '../services/exception-handling.service';
import { catchError } from 'rxjs/internal/operators/catchError';

@Injectable()
export class ErrorServerInterceptor implements HttpInterceptor {

  constructor(public router: Router) {
  }
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    return next.handle(request).pipe(catchError<any,any>((error: HttpErrorResponse) => {

      switch (error.status) {
        // case 500://InternalServerError
        //   this.router.navigate(['error'], { queryParams: { returnUrl: this.router.url } });
        //   break;
        case 401://Unauthorized
          this.router.navigate(['account/login'], { queryParams: { returnUrl: this.router.url } });
          break;
        case 403://Forbidden
        case 400://BadRequest
        case 500://InternalServerError
        default:
          return observableThrowError(error);
      }
    }) as any);

  }

}
