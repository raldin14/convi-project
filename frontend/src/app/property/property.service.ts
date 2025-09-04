import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Pagination, Property, StandardResponse } from '../types';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class PropertyService {
  #http = inject(HttpClient);
  constructor() { }


  getTotalProperties = this.#http.get<StandardResponse<number>>(environment.BACKEND_URL+'/properties/total-properties');

  getTotalRent = this.#http.get<StandardResponse<number>>(environment.BACKEND_URL+'/properties/rent-colleted');
  
  getProperties(page?: number){
    return this.#http.get<StandardResponse<Pagination>>(environment.BACKEND_URL+'/properties?page='+page);
  }

  getPropertyById(_id: string){
    return this.#http.get<StandardResponse<Property>>(environment.BACKEND_URL+'/properties/'+_id);
  }

  add(data: FormData){
    return this.#http.post<StandardResponse<string>>(environment.BACKEND_URL+'/properties',data);
  }

  delete(_id: string){
    return this.#http.delete<StandardResponse<number>>(environment.BACKEND_URL+'/properties/'+_id)
  }

  update(id:string,data: FormData){
    return this.#http.put<StandardResponse<number>>(environment.BACKEND_URL+'/properties/'+id,data);
  }

  estimate(data: object){
    return this.#http.post<any>(environment.BACKEND_URL+'/ai/rent-estimate', data);
  }

  search(query: string){
    return this.#http.get<StandardResponse<Property[]>>(environment.BACKEND_URL+'/properties/search',{params: {query}});
  }
}
