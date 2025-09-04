import { Component, inject } from '@angular/core';
import { SigninService } from './signin-service.service';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule,RouterLink],
  template: `
    <div class="register-container">
      <div class="register-box">
        <img src="rh.png" alt="logo final" class="logo"/>
        <h2>Create an Account</h2>

        <form [formGroup]="form" (ngSubmit)="onSubmit()">
          <input [formControl]="firstname" placeholder="John"/>
          <input [formControl]="lastname" placeholder="Smith"/>
          <input [formControl]="email" placeholder="example@email.com"/>
          <input [formControl]="password" placeholder="password" type="password"/>
          <select id="role" [formControl]="role" required>
            <option value="">Register as</option>
            <option value="agent">Agent</option>
            <option value="owner">Owner</option>
          </select>
          <button>Register</button>
        </form>

        <div class="back-to-login">
          <p>Already have an account? <a [routerLink]="['','signin']">Sign In</a></p>
        </div>
      </div>
    </div>
  `,
  styles: `
    .register-container{
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #f2f4f8;
      font-family: Arial, sans-serif;
    }

    .register-box{
      width: 100%;
      max-width: 400px;
      background-color: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 8px 16px rb=gba(0,0,0,0.1);
      text-align: center;
    }

    .logo{
      width: 80px;
      margin-bottom: 1rem;
    }

    h2{
      margin-bottom: 1.5rem;
      font-size: 1.5rem;
      color: #333;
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

    input {
      padding: 0.6rem;
      margin-top: 0.4rem;
      border: 1px solid #ccc;
      border-radius: 4px;
    }

    select {
      padding: 0.6rem;
      margin-top: 0.4rem;
      border: 1px solid #ccc;
      border-radius: 4px;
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
      background-color: #004199;
    }

    .back-to-login{
      margin-top: 1rem;
    }

    .back-to-login a{
      color: #0056b3;
      text-decoration: none;
      font-weight: bold;
    }

    .back-to-login a:hover{
      text-decoration: underline;
      cursor: pointer;
    }
  `
})
export class Register{
  #authService = inject(SigninService);
  #router = inject(Router);

  form = inject(FormBuilder).nonNullable.group({
    firstname: ['',Validators.required],
    lastname: ['',Validators.required],
    email: ['',Validators.required],
    password: ['',Validators.required],
    role: ['',Validators.required]
  });

  get firstname() { return this.form.controls.firstname;}
  get lastname() { return this.form.controls.lastname;}
  get email() { return this.form.controls.email;}
  get password() { return this.form.controls.password;}
  get role() { return this.form.controls.role;}

  constructor(){
  }

  onSubmit(){
    const new_user = {
      email: this.form.value.email,
      password: this.form.value.password,
      role: this.form.value.role,
      person:{
        firstname: this.form.value.firstname,
        lastname: this.form.value.lastname,
        email: this.form.value.email,
      }
    }
    console.log(new_user)
    
    this.#authService.register(new_user).subscribe(response =>{
      console.log(response.data);
      this.#router.navigate(['','signin']);
    });
  }
}
