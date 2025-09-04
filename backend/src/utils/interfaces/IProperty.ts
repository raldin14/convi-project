import { Types } from "mongoose";
import { IPerson } from "./IPerson";

export interface IProperty extends Document {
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
    owners: IPerson[];   
    tenants?: IPerson[]; 
    ownerUserIds?: Types.ObjectId[];
    tenantUserIds?: Types.ObjectId[];
    embedding?:{};
    userId: string;
  }