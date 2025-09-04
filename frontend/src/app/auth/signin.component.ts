import { Component, inject } from '@angular/core';
import { SigninService } from './signin-service.service';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Token } from '../types';


@Component({
  selector: 'app-signin',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
  <div class="container">
    <div class="left-side">
      <div class="slogan">
        <h1>Final Project!</h1>
        <p>Manage your properties and rentals</p>
      </div>
    </div>

    <div class="right-side">
      <div class="form-box">
        <img src="rh.png" alt="logo final" class="logo"/>
        <h2>Sign In to Your Account</h2>

        <form [formGroup]="form" (ngSubmit)="onSubmit()">
          <input [formControl]="email" placeholder="email@example.com"/>
          <input [formControl]="password" placeholder="Password" type="password"/>
          <div class="forgot">
            <a>Forgot password?</a>
          </div>
          <button>Sign In</button>
        </form>
        <div class="register">
          <p>Don't have an account? <a [routerLink]="['', 'register']"> Register</a></p>
        </div>
      </div>
    </div>
  </div>
  `,
  styles: `
    .contianer{
      display: flex;
      height: 100vh;
      font-family: Arial, sans-serif;
    }

    .left-side{
      flex: 1;
      background-color: #0056b3;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem;
    }

    .slogan{
      text-align: center;
    }

    .slogan h1{
      font-size: 2.5rem;
      marging-bottom: 1rem;
    }

    .slogan p{
      font-size: 1.2rem;
    }

    .right-side{
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem;
    }

    .form-box{
      width: 100%;
      max-width: 400px;
      text-align: center;
    }

    .logo{
      width: 80px;
      margin-bottom: 1rem;
    }

    h2{
      margin-bottom: 1.5rem;
    }

    form{
      display: flex;
      flex-direction: column;
      text-align: left;
    }

    label{
      margin-top: 1rem;
      font-weight: bold;
    }

    input{
      padding: 0.6rem;
      margin-top: 0.4rem;
      border: 1px solid #ccc;
      border-radius: 4px;
    }

    .forgot{
      text-align: right;
      margin-top: 0.5rem;
      cursor: pointer;
    }

    .forgot a{
      color:#0056b3;
      text-decoration: none;
      font-size: 0.9rem;
    }

    .forgot a:hover{
      text-decoration: underline;
    }

    button{
      margin-top: 1.5rem;
      padding: 0.7rem;
      background-color: #0056b3;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }

    button:hover{
      background-color: #003f88;
    }

    .register{
      margin-top: 1rem;
    }

    .register a{
      color: #0056b3;
      text-decoration: none;
      font-weight: bold;
    }

    .register a:hover{
      text-decoration: underline;
      cursor: pointer;
    }
  `
})
export class Signin {
  #authService = inject(SigninService);
  #router = inject(Router);

  form = inject(FormBuilder).nonNullable.group({
    email: ['raldin@example.com',Validators.required],
    password: ['123456',Validators.required]
  });

  get email() { return this.form.controls.email;}
  get password() { return this.form.controls.password;}

  constructor(){
    if(this.#authService.isLoggedIn()){
      this.#router.navigate(['','dashboard']);
    }
  }

  onSubmit(){
    this.#authService.signin(this.form.value).subscribe(response => {

      const accessToken = response.data.accessToken;
      const refreshToken = response.data.refreshToken;
      const decode_token = JSON.parse(atob(accessToken.split('.')[1])) as Token;

      this.#authService.accessToken.set(accessToken);
      this.#authService.refreshToken.set(refreshToken);
      this.#authService.user.set(decode_token);
      this.#router.navigate(['','property','dashboard']);
    });
  }
}
