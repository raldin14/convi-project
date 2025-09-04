import { Component, effect, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { SigninService } from '../auth/signin-service.service';
import { Initial_State } from '../types';
import { Sidebar } from '../components/sidebar.component';
import { PropertyService } from './property.service';

@Component({
  selector: 'app-dashboard',
  imports: [Sidebar],
  template: `
    <div class="container">
      <app-sidebar></app-sidebar>

      <div class="content">
        <header class="dashboard-header">
          <h1>Welcome, {{fullname()}}</h1>
          <p>Managing all properties.</p>
        </header>

        <section class="dashboard-widgets">
          <div class="widget-card">
            <h3>Total Properties</h3>
            <p> {{totalProperties()}} </p>
          </div>
          @if(role() === 'admin' || role() === 'agent'){
            <div class="widget-card">
              <h3>Rent Collected</h3>
              <p> {{totalRent()}} </p>
            </div>
          }          
        </section>
      </div>
    </div>
  `,
  styles: `
  .container {
    display: flex;
    height: 100vh;
    font-family: Arial, sans-serif;
    background-color: #f5f7fa;
  }
  
  .content {
    flex-grow: 1;
    padding: 2rem;
    overflow-y: auto;
  }
  
  .dashboard-header h1 {
    margin: 0;
    font-size: 2rem;
    color: #1e293b;
  }
  
  .dashboard-header p {
    color: #64748b;
    margin-bottom: 2rem;
  }
  
  .dashboard-widgets {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
  }
  
  .widget-card {
    background-color: white;
    padding: 1.2rem;
    border-radius: 8px;
    box-shadow: 0 2px 6px rgba(0,0,0,0.05);
    text-align: center;
    border-left: 5px solid #3b82f6;
  }
  
  .widget-card h3 {
    margin-bottom: 0.5rem;
    color: #1e40af;
  }
  
  .widget-card p {
    font-size: 1.5rem;
    color: #0f172a;
  }
  
  .dashboard-tables {
    display: flex;
    gap: 2rem;
    flex-wrap: wrap;
  }
  
  .table-section {
    background-color: white;
    padding: 1rem;
    border-radius: 8px;
    flex: 1;
    min-width: 300px;
    box-shadow: 0 2px 6px rgba(0,0,0,0.05);
  }
  
  .table-section h2 {
    margin-bottom: 1rem;
    font-size: 1.2rem;
    color: #0f172a;
  }
  
  .table-section ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  
  .table-section li {
    padding: 0.5rem 0;
    border-bottom: 1px solid #e2e8f0;
  }

  `
})
export class Dashboard {
  userService = inject(SigninService);
  proeprtyService = inject(PropertyService);
  #router = inject(Router);
  totalProperties = signal(0);
  totalRent = signal(0);
  role = signal('');
  fullname = signal('');
  constructor(){
    effect(()=>{
      this.fullname.set(this.userService.user().fullname);
      this.role.set(this.userService.user().role);
      this.proeprtyService.getTotalProperties.subscribe(response =>{
        this.totalProperties.set(response.data);
      });

      this.proeprtyService.getTotalRent.subscribe(response =>{
        this.totalRent.set(response.data);
      });
    })
  }
  logout() {
    this.userService.accessToken.set('');
    this.userService.refreshToken.set('');
    this.userService.user.set(Initial_State);
    this.#router.navigate(['','signin']);
  }
}
