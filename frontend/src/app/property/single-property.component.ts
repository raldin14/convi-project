import { Component, effect, inject, input, signal } from '@angular/core';
import { Sidebar } from '../components/sidebar.component';
import { Title } from '@angular/platform-browser';
import { Property, initial_property } from '../types';
import { Router } from '@angular/router';
import { PropertyService } from './property.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { environment } from '../../environments/environment.development';

@Component({
  selector: 'app-single-property',
  imports: [Sidebar,ReactiveFormsModule],
  template: `
    <div class="container">
     <app-sidebar></app-sidebar>
     <div class="property-content">
        <img [src]="property().cover_picture ? imageBaseUrl+'/images/'+property().cover_picture : 'rh.png'" alt="Property Image" class="property-image" />

        <h2>{{ property().propertyName }}</h2>

        <div class="property-info">
          <div class="info-column">
            <p><strong>Address:</strong> {{ property().address }}</p>
            <p><strong>City:</strong> {{ property().city }}</p>
            <p><strong>State:</strong> {{ property().state }}</p>
            <p><strong>Zip Code:</strong> {{ property().zipCode }}</p>
            <p><strong>Type:</strong> {{ property().type }}</p>
          </div>
          <div class="info-column">
            <p><strong>Bedrooms:</strong> {{ property().bedrooms }}</p>
            <p><strong>Bathrooms:</strong> {{ property().bathrooms }}</p>
            <p><strong>Size:</strong> {{ property().sizeSqFt }} sq ft</p>
            <p><strong>Year Built:</strong> {{ property().yearBuilt }}</p>
            <p><strong>Rent:</strong> $ {{ property().rentPrice }}</p>
          </div>
        </div>

        <div class="actions">
          <button class="btn edit" (click)="editProperty()">Edit</button>
          <button class="btn delete" (click)="deleteProperty()">Delete</button>
        </div>

        <form [formGroup]="form" (ngSubmit)="onEstimate()">
          <label>If you want a rentprice suggestion try this form</label>
          <input type="text" name="city" [formControl]="city" placeholder="City" required />
          <input type="number" name="bedrooms" [formControl]="bedrooms" placeholder="Bedrooms" required />
          <input type="number" name="bathrooms" [formControl]="bathrooms" placeholder="Bathrooms" required />
          <input type="number" name="sizeSqFt" [formControl]="sizeSqFt" placeholder="Size (sqft)" required />
          <button type="submit" class="btn edit">Estimate Rent</button>
        </form>

        <div>
          <h3>Suggested Rent:</h3>
          <p>{{ estimate() }}</p>
        </div>
      </div>
    </div>
  `,
  styles: `
  .container {
    display: flex;
    font-family: Arial, sans-serif;
    background-color: #f5f7fa;
  }

  .property-detail {
    background-color: #fff;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    max-width: 800px;
    margin: 0 auto;
  }
  
  .property-image {
    width: 100%;
    height: 300px;
    object-fit: cover;
    display: block;
  }
  
  .property-content {
    background-color: #fff;
    border-radius: 8px;
    // overflow: hidden;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    margin: 2rem;
    padding: 1.5rem;
  }
  
  .property-content h2 {
    margin-top: 0;
    margin-bottom: 1rem;
    color: #1e3a8a;
    text-align: center;
  }
  
  .property-info {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    margin-bottom: 1.5rem;
  }
  
  .info-column {
    flex: 1 1 45%;
    margin-bottom: 1rem;
  }
  
  .info-column p {
    margin: 0.3rem 0;
    font-size: 0.95rem;
  }
  
  .actions {
    text-align: center;
    margin-top: 1rem;
  }
  
  .btn {
    padding: 0.6rem 1.2rem;
    font-weight: bold;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    margin: 0 0.5rem;
  }
  
  .btn.edit {
    background-color: #3b82f6;
    color: white;
  }
  
  .btn.delete {
    background-color: #ef4444;
    color: white;
  }

  input {
    padding: 0.6rem;
    margin-top: 0.4rem;
    border: 1px solid #ccc;
    border-radius: 4px;
  }

  form{
    display: flex;
    flex-direction: column;
    text-align: left;
  }
  `
})
export class SingleProperty {
  _id= input('');
  title = inject(Title);
  property = signal<Property>(initial_property);
  estimate = signal('');
  propertyService = inject(PropertyService);
  #router = inject(Router);
  imageBaseUrl = environment.BACKEND_URL;
  form = inject(FormBuilder).nonNullable.group({
    city: ['', Validators.required],
    sizeSqFt: [0],
    lotSize: [0],
    bedrooms: [0],
    bathrooms: [0]
});

  get city() { return this.form.controls.city;}
  get sizeSqFt() { return this.form.controls.sizeSqFt;}
  get lotSize() { return this.form.controls.lotSize;}
  get bedrooms() { return this.form.controls.bedrooms;}
  get bathrooms() { return this.form.controls.bathrooms;}

  constructor(){
    effect(()=>{
      this.propertyService.getPropertyById(this._id()).subscribe(response =>{
        this.form.patchValue(response.data);
        this.property.set(response.data);
      });
      this.title.setTitle(this.property().propertyName)
    })
  }
  editProperty(){
    this.#router.navigate(['','property','update',this._id()]);
  }
  deleteProperty(){
    this.propertyService.delete(this._id()).subscribe(result =>{
      if(result.data === 1){
        this.#router.navigate(['','property','properties']);
      }
    });
  }

  onEstimate() {
    const data_to_submit = {
      city: this.city.value,
      sizeSqFt: this.sizeSqFt.value,
      bedrooms: this.bedrooms.value,
      bathrooms: this.bathrooms.value
    }

    this.propertyService.estimate(data_to_submit)
      .subscribe(res => this.estimate.set(res.estimate));
  }
}
