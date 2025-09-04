import { HttpClient } from '@angular/common/http';
import { Injectable, effect, inject, signal } from '@angular/core';
import { Initial_State, StandardResponse, Token } from '../types';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class SigninService {
  #http = inject(HttpClient);
  accessToken = signal('');
  refreshToken = signal('');
  user = signal<Token>(Initial_State);
  constructor() { 
    effect(()=>{
      localStorage.setItem('accessToken',this.accessToken());
      localStorage.setItem('refreshToken',this.refreshToken());
      localStorage.setItem('user',JSON.stringify(this.user()));
    })
  }

  signin(data: Partial<{email:string, password: string}>){
    return this.#http.post<StandardResponse<{accessToken: string, refreshToken: string}>>(environment.BACKEND_URL+'/users/signin',data);
  }

  register(data: object){
    return this.#http.post<StandardResponse<string>>(environment.BACKEND_URL+'/users/register',data);
  }

  isLoggedIn(){
    return this.accessToken() ? true : false;
  }

  refreshTokenValidator(){
    const data = {refreshToken: this.refreshToken()}
    return this.#http.post<StandardResponse<{accessToken: string, refreshToken: string}>>(environment.BACKEND_URL+'/users/signin',data);
  }

  logout(){
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  }
}

