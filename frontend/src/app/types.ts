export interface StandardResponse<T> {
    success: boolean;
    data: T;
}

export type Token = {
    _id: string,
    email: string,
    role: string,
    fullname: string
};

export const Initial_State: Token = {
    _id: '',
    email: '',
    role: '',
    fullname: ''
};

export type User = {
    _id: string;
    email: string;
    password: string;
    role: 'admin' | 'agent' | 'owner' | 'user';
    isActive: boolean;
    person: Person;
}

export type Person = {
    _id: string;
    firstname: string;
    lastname: string;
    phone?: string;
    email?: string;
    address?: string;
    picture?:   string;
}

export type Property = {
    _id: string;
    propertyName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    type: string;
    yearBuilt?: number;
    sizeSqFt?: number;
    lotSize?: number;
    bedrooms?: number;
    bathrooms?: number;
    propertyAmount: number;
    rentPrice?: number;
    cover_picture?: string;
    pictures?: string[],
    owners: Person[];   
    tenants?: Person[]; 
    ownerUserIds: string[];
    tenantUserIds?: string[];
    userId: string;
  }

export const initial_property: Property ={
    _id: '',
    propertyName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    type: '',
    yearBuilt: 0,
    sizeSqFt: 0,
    lotSize: 0,
    bedrooms: 0,
    bathrooms: 0,
    propertyAmount: 0,
    rentPrice: 0,
    cover_picture: '',
    owners: [],
    tenants:[],
    ownerUserIds: [],
    userId: ''
  }

export type Pagination = {
    properties: Property[];
    totalItems: number;
    totalPages: number;
    currentPage: number;
}