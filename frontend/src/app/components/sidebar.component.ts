import { Component, effect, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { SigninService } from '../auth/signin-service.service';
import { Initial_State } from '../types';
import {MatIconModule} from '@angular/material/icon';
@Component({
  selector: 'app-sidebar',
  imports: [RouterLink,MatIconModule],
  template: `
    <aside class="sidebar">
      <nav>
        <a [routerLink]="['','property','dashboard']" routerLinkActive="active"><mat-icon aria-hidden="false" fontIcon="home"></mat-icon>Dashboard</a>
        @if(role() !== 'user'){
          <a [routerLink]="['','property','properties']"><mat-icon aria-hidden="false" fontIcon="business"></mat-icon>Properties</a>
          <a [routerLink]="['','property','add']"><mat-icon aria-hidden="false" fontIcon="add"></mat-icon>Add Property</a>
          <a [routerLink]="['','dashboard']"><mat-icon aria-hidden="false" fontIcon="settings"></mat-icon>Settings</a>
        }
        
      </nav>
      <div class="sidebar-footer">
        <a (click)=logout()><mat-icon aria-hidden="false" fontIcon="logout"></mat-icon> Logout</a>
      </div>
    </aside>
  `,
  styles: `
    .sidebar{
      width: 250px;
      background-color: #1e293b;
      color: white;
      display: flex;
      flex-direction: column;
      padding: 1.5rem;
      height:95vh;
    }

    .sidebar h2{
      margin-bottom: 2rem;
    }

    .sidebar nav a {
      display: block;
      color: #cbd5e1;
      margin-bottom: 1rem;
      text-decoration: none;
    }

    .sidebar nav a.active{
      font-weight: bold;
      color: white;
    }

    .sidebar-footer{
      margin-top: auto;
      font-size: 0.8rem;
      color: #94a3b8;
    }

    .sidebar-footer a{
      cursor: pointer;
    }
  `
})
export class Sidebar {
  userService = inject(SigninService);
  #router = inject(Router);
  role = signal('');
  constructor(){
    effect(()=>{
      this.role.set(this.userService.user().role);
    })
  }
  logout() {
    this.userService.accessToken.set('');
    this.userService.refreshToken.set('');
    this.userService.user.set(Initial_State);
    this.#router.navigate(['', 'signin']);
  }
}
