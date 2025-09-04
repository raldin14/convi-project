import { ApplicationConfig, inject, provideAppInitializer, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { tokenInterceptor } from './token-interceptor.interceptor';
import { SigninService } from './auth/signin-service.service';

const init = () =>{
  const authService = inject(SigninService);
  const accessToken = localStorage.getItem('accessToken');
  const refreshToken = localStorage.getItem('refreshToken');
  const user = localStorage.getItem('user');
  if(accessToken){
    authService.accessToken.set(accessToken);
  }
  if(refreshToken){
    authService.refreshToken.set(refreshToken);
  }
  if(user){
    authService.user.set(JSON.parse(user));
  }
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideAppInitializer(init),
    provideHttpClient(withInterceptors([tokenInterceptor])),
    provideZoneChangeDetection({ eventCoalescing: true }), 
    provideRouter(routes, withComponentInputBinding())
  ]
};
