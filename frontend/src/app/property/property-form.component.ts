import { Component, effect, inject, input, signal } from '@angular/core';
import { Sidebar } from '../components/sidebar.component';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PropertyService } from './property.service';
import { Router } from '@angular/router';
import { SigninService } from '../auth/signin-service.service';

@Component({
  selector: 'app-property-form',
  imports: [Sidebar,ReactiveFormsModule],
  template: `
  <div class="container">
    <app-sidebar></app-sidebar>
    <div class="content">
        <header class="dashboard-header">
          <h1>Welcome, {{user()}}</h1>
          <p>Managing all properties.</p>
        </header>
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <div class="form-grid">
        <div>
          <label>Cover Picture</label>
          <input type="file" (change)="access_file($event)" />
        </div>
        <div>
          <label>Property Name</label>
          <input [formControl]="propertyName" type="text" />
        </div>
        <div>
          <label>Address</label>
          <input [formControl]="address" type="text" />
        </div>
        <div>
          <label>City</label>
          <input [formControl]="city" type="text" />
        </div>
        <div>
          <label>State</label>
          <select name="state" [formControl]="state" required>
            <option value="">Select a state</option>
            <option value="AL">Alabama</option>
            <option value="AK">Alaska</option>
            <option value="AZ">Arizona</option>
            <option value="AR">Arkansas</option>
            <option value="CA">California</option>
            <option value="CO">Colorado</option>
            <option value="CT">Connecticut</option>
            <option value="DE">Delaware</option>
            <option value="FL">Florida</option>
            <option value="GA">Georgia</option>
            <option value="HI">Hawaii</option>
            <option value="ID">Idaho</option>
            <option value="IL">Illinois</option>
            <option value="IN">Indiana</option>
            <option value="IA">Iowa</option>
            <option value="KS">Kansas</option>
            <option value="KY">Kentucky</option>
            <option value="LA">Louisiana</option>
            <option value="ME">Maine</option>
            <option value="MD">Maryland</option>
            <option value="MA">Massachusetts</option>
            <option value="MI">Michigan</option>
            <option value="MN">Minnesota</option>
            <option value="MS">Mississippi</option>
            <option value="MO">Missouri</option>
            <option value="MT">Montana</option>
            <option value="NE">Nebraska</option>
            <option value="NV">Nevada</option>
            <option value="NH">New Hampshire</option>
            <option value="NJ">New Jersey</option>
            <option value="NM">New Mexico</option>
            <option value="NY">New York</option>
            <option value="NC">North Carolina</option>
            <option value="ND">North Dakota</option>
            <option value="OH">Ohio</option>
            <option value="OK">Oklahoma</option>
            <option value="OR">Oregon</option>
            <option value="PA">Pennsylvania</option>
            <option value="RI">Rhode Island</option>
            <option value="SC">South Carolina</option>
            <option value="SD">South Dakota</option>
            <option value="TN">Tennessee</option>
            <option value="TX">Texas</option>
            <option value="UT">Utah</option>
            <option value="VT">Vermont</option>
            <option value="VA">Virginia</option>
            <option value="WA">Washington</option>
            <option value="WV">West Virginia</option>
            <option value="WI">Wisconsin</option>
            <option value="WY">Wyoming</option>
          </select>
        </div>
        <div>
          <label>Zip Code</label>
          <input [formControl]="zipCode" type="text" />
        </div>
        <select [formControl]="type" required>
          <option value="">Property Type</option>
          <option value="single-family">single-family</option>
          <option value="condo">condo</option>
          <option value="townhouse">townhouse</option>
          <option value="duplex">duplex</option>
          <option value="land">land</option>
        </select>
        <div>
          <label>Year Built</label>
          <input [formControl]="yearBuilt" type="number" />
        </div>
        <div>
          <label>Size SqFt</label>
          <input [formControl]="sizeSqFt" type="number" />
        </div>
        <div>
          <label>Lot Size</label>
          <input [formControl]="lotSize" type="number" />
        </div>
        <div>
          <label>Bedrooms</label>
          <input [formControl]="bedrooms" type="number" />
        </div>
        <div>
          <label>Bathrooms</label>
          <input [formControl]="bathrooms" type="number" />
        </div>
        <div>
          <label>Property Amount</label>
          <input [formControl]="propertyAmount" type="number" />
        </div>
        <div>
          <label>Rent Price</label>
          <input [formControl]="rentPrice" type="number" />
        </div>       
        <div>
          <label>Owner Firstname</label>
          <input [formControl]="ownerFirstname" type="text" />
        </div>    
        <div>
          <label>Owner Lastname</label>
          <input [formControl]="ownerLastname" type="text" />
        </div>
        <div>
          <label>Owner Phone</label>
          <input [formControl]="ownerPhone" type="text" />
        </div>
        <div>
          <label>Owner Email</label>
          <input [formControl]="ownerEmail" type="text" />
        </div>
        <div>
          <label>Tenant Firstname</label>
          <input [formControl]="tenantFirstname" type="text" />
        </div>    
        <div>
          <label>Tenant Lastname</label>
          <input [formControl]="tenantLastname" type="text" />
        </div>
        <div>
          <label>Tenant Phone</label>
          <input [formControl]="tenantPhone" type="text" />
        </div>
        <div>
          <label>Tenant Email</label>
          <input [formControl]="tenantEmail" type="text" />
        </div>
      </div>

      <button >Submit</button>
    </form>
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

  .form-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
  }
  
  form {
    max-width: 1000px;
    margin: auto;
    padding: 2rem;
    background: #fafafa;
    border: 1px solid #ddd;
    border-radius: 8px;
  }
  
  form div {
    margin: 5px;
  }

  label {
    display: block;
    font-weight: bold;
    margin-bottom: 0.25rem;
  }
  
  input[type="text"],
  input[type="number"],
  input[type="file"],select {
    width: 100%;
    padding: 0.5rem;
    font-size: 1rem;
  }

  button {
    margin-top: 2rem;
    padding: 0.75rem 1.5rem;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 4px;
    font-size: 1rem;
  }
  
  button:hover {
    background-color: #0056b3;
  }
  `
})
export class PropertyForm {
  _id = input('');
  user = signal('');
  propertyService = inject(PropertyService);
  userService = inject(SigninService);
  #router = inject(Router);
  file!:File;
  form = inject(FormBuilder).nonNullable.group({
      propertyName: ['', Validators.required],
      address: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zipCode: ['', Validators.required],
      type: ['', Validators.required],
      yearBuilt: [0],
      sizeSqFt: [0],
      lotSize: [0],
      bedrooms: [0],
      bathrooms: [0],
      propertyAmount: [0, Validators.required],
      rentPrice: [0],
      ownerFirstname: ['', Validators.required],
      ownerLastname: ['', Validators.required],
      ownerPhone: [''],
      ownerEmail: [''],
      tenantFirstname: [''],
      tenantLastname: [''],
      tenantPhone: [''],
      tenantEmail: ['']
  });

  get propertyName() { return this.form.controls.propertyName;}
  get address() { return this.form.controls.address;}
  get city() { return this.form.controls.city;}
  get state() { return this.form.controls.state;}
  get zipCode() { return this.form.controls.zipCode;}
  get type() { return this.form.controls.type;}
  get yearBuilt() { return this.form.controls.yearBuilt;}
  get sizeSqFt() { return this.form.controls.sizeSqFt;}
  get lotSize() { return this.form.controls.lotSize;}
  get bedrooms() { return this.form.controls.bedrooms;}
  get bathrooms() { return this.form.controls.bathrooms;}
  get propertyAmount() { return this.form.controls.propertyAmount;}
  get rentPrice() { return this.form.controls.rentPrice;}
  get ownerFirstname() { return this.form.controls.ownerFirstname;}
  get ownerLastname() { return this.form.controls.ownerLastname;}
  get ownerPhone() { return this.form.controls.ownerPhone;}
  get ownerEmail() { return this.form.controls.ownerEmail;}
  get tenantFirstname() { return this.form.controls.tenantFirstname;}
  get tenantLastname() { return this.form.controls.tenantLastname;}
  get tenantPhone() { return this.form.controls.tenantPhone;}
  get tenantEmail() { return this.form.controls.tenantEmail;}
  
  access_file(event: Event){
    const input = event.target as HTMLInputElement;
    if(input.files!.length > 0) {
      console.log(input.files![0]);
      this.file = input.files![0];}
  }

  constructor(){
    this.user.set(this.userService.user().fullname);
    effect(()=>{
      if(this._id()){
        this.propertyService.getPropertyById(this._id()).subscribe(response =>{

          this.form.patchValue(response.data);
          this.form.controls.ownerFirstname.setValue(response.data.owners[0].firstname);
          this.form.controls.ownerLastname.setValue(response.data.owners[0].lastname);
          this.form.controls.ownerPhone.setValue(response.data.owners[0].phone || '');
          this.form.controls.ownerEmail.setValue(response.data.owners[0].email || '');
          this.form.controls.tenantFirstname.setValue(response.data.tenants ? response.data.tenants[0].firstname : '');
          this.form.controls.tenantLastname.setValue(response.data.tenants ? response.data.tenants[0].lastname : '');
          this.form.controls.tenantPhone.setValue(response.data.tenants ? response.data.tenants[0].phone || '' : '');
          this.form.controls.tenantEmail.setValue(response.data.tenants ? response.data.tenants[0].email || '' : '');
        })
      }      
    })
  }
  onSubmit(){
    if(this._id()){
      this.updateProperty();
    }else{
      this.addProperty();
    }
  }

  addProperty(){
    let withTenant = {};
    let tenant ={};
    const data_to_submit = new FormData();
    data_to_submit.append('propertyName', this.propertyName.value);
    data_to_submit.append('address', this.address.value);
    data_to_submit.append('city', this.city.value);
    data_to_submit.append('state', this.state.value);
    data_to_submit.append('zipCode', this.zipCode.value);
    data_to_submit.append('type', this.type.value);
    data_to_submit.append('yearBuilt', this.yearBuilt.value.toString());
    data_to_submit.append('sizeSqFt', this.sizeSqFt.value.toString());
    data_to_submit.append('lotSize', this.lotSize.value.toString());
    data_to_submit.append('bedrooms', this.bedrooms.value.toString());
    data_to_submit.append('bathrooms', this.bathrooms.value.toString());
    data_to_submit.append('propertyAmount', this.propertyAmount.value.toString());
    data_to_submit.append('rentPrice', this.rentPrice.value.toString());
    data_to_submit.append('cover_picture', this.file);
    const owner = {
      firstname: this.form.value.ownerFirstname,
      lastname: this.form.value.ownerLastname,
      phone: this.form.value.ownerPhone,
      email: this.form.value.ownerEmail
    };
    data_to_submit.append('owners', JSON.stringify([owner]));
    
    if(this.form.value.tenantLastname){
        data_to_submit.append('tenants', JSON.stringify([{
          firstname: this.form.value.tenantFirstname,
          lastname: this.form.value.tenantLastname,
          phone: this.form.value.tenantPhone,
          email: this.form.value.tenantEmail
        }]));
    }

    this.propertyService.add(data_to_submit).subscribe(result => {
      console.log(result.data)
      this.#router.navigate(['','property','properties']);
    })
  }

  updateProperty() {
    const data_to_submit = new FormData();
  
    const safeAppend = (key: string, value: string | number) => {
      if (value !== undefined && value !== null) {
        data_to_submit.append(key, value.toString());
      }
    };
  
    safeAppend('propertyName', this.propertyName.value);
    safeAppend('address', this.address.value);
    safeAppend('city', this.city.value);
    safeAppend('state', this.state.value);
    safeAppend('zipCode', this.zipCode.value);
    safeAppend('type', this.type.value);
    safeAppend('yearBuilt', this.yearBuilt.value);
    safeAppend('sizeSqFt', this.sizeSqFt.value);
    safeAppend('lotSize', this.lotSize.value);
    safeAppend('bedrooms', this.bedrooms.value);
    safeAppend('bathrooms', this.bathrooms.value);
    safeAppend('propertyAmount', this.propertyAmount.value);
    safeAppend('rentPrice', this.rentPrice.value);
  
    if (this.file) {
      data_to_submit.append('cover_picture', this.file);
    }
  
    const owner = {
      firstname: this.form.value.ownerFirstname,
      lastname: this.form.value.ownerLastname,
      phone: this.form.value.ownerPhone,
      email: this.form.value.ownerEmail
    };
    data_to_submit.append('owners', JSON.stringify([owner]));
  
    const tenant = [];
    if (this.form.value.tenantFirstname) {
      tenant.push({
        firstname: this.form.value.tenantFirstname,
        lastname: this.form.value.tenantLastname,
        phone: this.form.value.tenantPhone,
        email: this.form.value.tenantEmail
      });
      data_to_submit.append('tenants', JSON.stringify(tenant));
    }

    for (const [key, value] of data_to_submit.entries()) {
      console.log(`${key}:`, value);
    }
  
    this.propertyService.update(this._id(), data_to_submit).subscribe(result => {
      console.log(result.data);
      this.#router.navigate(['', 'property', 'properties']);
    });
  }
  
}
