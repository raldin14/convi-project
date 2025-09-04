import { Component, inject, signal } from '@angular/core';
import { Sidebar } from '../components/sidebar.component';
import { Property } from '../types';
import { PropertyService } from './property.service';
import { SigninService } from '../auth/signin-service.service';
import { Router, RouterLink } from '@angular/router';
import {MatCardModule} from '@angular/material/card';
import {MatPaginatorModule, PageEvent} from '@angular/material/paginator';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { environment } from '../../environments/environment.development';

@Component({
  selector: 'app-properties',
  imports: [Sidebar,RouterLink,MatCardModule,MatPaginatorModule,ReactiveFormsModule],
  template: `
    <div class="container">
      <app-sidebar></app-sidebar>
      <div class="content">
        <header class="dashboard-header">
          <h1>Welcome, {{user()}}</h1>
          <p>Managing all properties.</p>
        </header>
        <div class="property-header">
        
          <input type="text" [formControl]="searchText" (input)="onSearchChange($event)"  placeholder="Search properties..." class="search-bar" />
          
          <button class="add-btn" (click)="addProperty()">+ Add Property</button>
        </div>
        <!----Chnages -->
        <mat-card class="example-card" appearance="outlined">
        <mat-card-content>
          @for(property of properties(); track property._id){
            <section class="widgets">
              <div class="widget-card">

                <div class="widget-image">
                @if(property.cover_picture){
                  <img [src]="imageBaseUrl+'/images/'+property?.cover_picture" alt="Property Icon" />
                }@else{
                  <img src="rh.png" alt="Property Icon" />
                }
                </div>

              <div class="widget-content">
                <h3><a [routerLink]="['','property','single',property._id]">{{property.propertyName}}</a></h3>
                <div class="widget-subtitles">
                  <div>
                    <p><strong>Address:</strong> {{property.address}}</p>
                    <p><strong>Owner:</strong> {{property.owners[0].firstname}} {{property.owners[0].lastname}}</p>
                    <p><strong>Property Worth:</strong> {{property.propertyAmount}}</p>
                  </div>
                  @if(property.tenants && property.tenants.length > 0){
                    <div>
                      <p><strong>Tenant:</strong>  {{property.tenants[0].firstname}} {{property.tenants[0].lastname}}</p>
                      <p><strong>Rent Price:</strong> {{property.rentPrice}}</p>
                    </div>
                  }                
                </div>
              </div>

              <div class="widget-actions">
                <button class="edit-btn" (click)="edit(property._id)">Edit</button>
                <button class="delete-btn" (click)="delete(property._id)">Delete</button>
              </div>
            </div>
          </section>
          }@empty{
            <p>No properties to list</p>
          }
          </mat-card-content>
          <mat-card-actions>
        <mat-paginator 
          [length]="total()"
          [pageSize]="pagesize()"
          (page)="nextRecipe($event)"
          aria-label="Select page">
        </mat-paginator>
      </mat-card-actions>
        </mat-card>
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

    .property-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }
    
    .widgets {
      padding: 1rem;
    }
    
    .widget-card {
      background-color: white;
      padding: 1.2rem;
      border-radius: 8px;
      box-shadow: 0 2px 6px rgba(0,0,0,0.05);
      border-left: 5px solid #3b82f6;
    
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
    }
    
    .widget-image img {
      width: 60px;
      height: 60px;
      object-fit: contain;
    }
    
    .widget-content {
      flex: 1;
    }
    
    .widget-content h3 {
      margin: 0 0 0.5rem;
      color: #1e40af;
    }
    
    .widget-content a {
      text-decoration: none;
      cursor: pointer;
    }

    .widget-subtitles {
      display: flex;
      justify-content: space-around;
      gap: 1.5rem;
    }
    
    .widget-subtitles p {
      margin: 0.2rem 0;
      font-size: 0.95rem;
      color: #0f172a;
    }
    
    .widget-actions {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
     form{
      width: 100%;
     }
    .search-bar {
      width: 60%;
      padding: 10px;
      border-radius: 8px;
      border: 1px solid #ccc;
    }
    
    .add-btn {
      background-color: #3b82f6;
      color: white;
      border: none;
      padding: 10px 16px;
      border-radius: 8px;
      cursor: pointer;
      font-weight: bold;
    }
    
    .add-btn:hover {
      background-color: #2563eb;
    }
    
    .edit-btn,
    .delete-btn {
      padding: 0.4rem 0.8rem;
      border: none;
      border-radius: 6px;
      font-size: 0.9rem;
      cursor: pointer;
      color: white;
    }

    .edit-btn {
      background-color: #3b82f6;
    }

    .delete-btn {
      background-color: #ef4444;
    }
    .property-list {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 20px;
    }
    
    .property-card {
      background-color: #f9f9f9;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      transition: transform 0.2s ease;
    }
    
    .property-card:hover {
      transform: translateY(-5px);
    }
    
    .property-image {
      width: 100%;
      height: 180px;
      object-fit: cover;
    }
    
    .property-info {
      padding: 15px;
    }
  `
})
export class Properties {
  properties = signal<Property[]>([]);
  propertyService = inject(PropertyService);
  signinService = inject(SigninService);
  #router = inject(Router)
  user = signal('');
  protected page = signal(0);
  protected pagesize = signal(10);
  protected total = signal(0);
  imageBaseUrl = environment.BACKEND_URL;
  form = inject(FormBuilder).nonNullable.group({
    searchText: ['']
  });

  get searchText(){ return this.form.controls.searchText;}

  constructor(){
    this.user.set(this.signinService.user().fullname);
    this.getAllProperties();
  }

  getAllProperties(){
    this.propertyService.getProperties(this.page()).subscribe(response => {
      this.properties.set(response.data.properties);
      this.page.set(response.data.currentPage);
      this.pagesize.set(response.data.totalItems);
      this.total.set(response.data.totalPages);
    });

  }

  addProperty(){
    this.#router.navigate(['','property','add']);
  }

  delete(id: string){
    this.propertyService.delete(id).subscribe(result =>{
      if(result.data === 1){
        this.properties.update(properties =>{
          return properties.filter(property => property._id !== id);
        })
      }
    });
  }

  edit(id: string){
    this.#router.navigate(['', 'property', 'update',id]);
  }

  nextRecipe(event: PageEvent){
    this.page.set(event.pageIndex);
    this.propertyService.getProperties(this.page());
  }

  onSearchChange(event: Event) {  
    const input = event.target as HTMLInputElement;
    const value = input?.value || '';
    console.log(this.form.controls.searchText)
    if(value !== ''){
      this.propertyService.search(value).subscribe(response =>{
        this.properties.set(response.data);
      });
    }else{
      this.getAllProperties();
    }
    
  }
}
