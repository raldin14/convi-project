import { Routes } from "@angular/router";
import { Dashboard } from "./dashboard.component";
import { Properties } from "./properties.component";
import { PropertyForm } from "./property-form.component";
import { SingleProperty } from "./single-property.component";

export const propertyRoutes: Routes = [
    {path:'dashboard', component: Dashboard, title: 'Dashboard'},
    {path:'properties', component: Properties, title: 'Properties'},
    {path:'add', component: PropertyForm, title: 'New Property'},
    {path:'update/:_id', component: PropertyForm, title: 'Update Property'},
    {path:'single/:_id', component: SingleProperty}
];