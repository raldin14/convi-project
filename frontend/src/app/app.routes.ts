import { Routes } from '@angular/router';
import { Signin } from './auth/signin.component';
import { Register } from './auth/register.component';
import { inject } from '@angular/core';
import { SigninService } from './auth/signin-service.service';

export const routes: Routes = [
    {path: '', redirectTo: 'signin', pathMatch: 'full'},
    {path: 'signin', component: Signin, title: 'Sign in'},
    {path: 'register', component: Register, title: 'Register'},
    {path: 'property', loadChildren: () => import('./property/routes').then(routes => routes.propertyRoutes),
     canActivate: [()=>inject(SigninService).isLoggedIn()]},
];
