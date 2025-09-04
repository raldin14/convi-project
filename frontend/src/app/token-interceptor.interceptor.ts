import { HttpInterceptorFn } from '@angular/common/http';
import { SigninService } from './auth/signin-service.service';
import { inject } from '@angular/core';
import { catchError, switchMap, throwError } from 'rxjs';
import { Router } from '@angular/router';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(SigninService);
  const router = inject(Router);
  if(authService.isLoggedIn()){
    const reqWithToken = req.clone(
      {headers: req.headers.set('Authorization','Bearer '+authService.accessToken())}
    );

    return next(reqWithToken).pipe(
      catchError((error) => {
        if(error.error.error.trim() === 'jwt expired'){
          return authService.refreshTokenValidator().pipe(
            switchMap(newToken =>{
              if(newToken?.data?.accessToken){
                authService.accessToken.set(newToken.data.accessToken);
                authService.refreshToken.set(newToken.data.refreshToken);

                const reTryReq = req.clone({
                  headers: req.headers.set('Authorization','Bearer '+authService.accessToken())
                });
                return next(reTryReq);
              }else{
                console.log("will log out")
                authService.logout();
                router.navigate(['','signin']);
                return throwError(() => error);
              }
            })
          )
        }
        router.navigate(['','signin']);
                return throwError(() => error);
      }));
  }else{
    return next(req);
  }
  
};
