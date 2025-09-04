import { Schema, model, pluralize } from "mongoose";
import { PersonSchema } from "./Person";
import { IProperty } from "../utils/interfaces/IProperty";
pluralize(null);

const PropertySchema = new Schema({
    propertyName:   { type: String, required: true },
    address:   { type: String, required: true },
    city:      { type: String, required: true },
    state:     { type: String, required: true },
    zipCode:   { type: String, required: true },
    type:      { type: String, enum: ['single-family', 'condo', 'townhouse', 'duplex', 'land'], required: true },
    yearBuilt: { type: Number },
    sizeSqFt:  { type: Number },
    lotSize:   { type: Number },
    bedrooms:  { type: Number },
    bathrooms: { type: Number },
    propertyAmount: { type: Number, required: true },
    rentPrice: { type: Number },
    cover_picture:  String,
    pictures:  [{ type: String }],
    owners: [{
      ...PersonSchema.obj
    }],
    ownerUserIds:  [{ type: Schema.Types.ObjectId, ref: 'User' }],
    tenants: [{
      ...PersonSchema.obj,
      unitNumber: { type: String },
      leaseStart: { type: Date },
      leaseEnd:   { type: Date }
    }],
    tenantUserIds: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    embedding: {
      type: [Number],
      validate: (arr: number[]) => arr.length === 1536,
    },
    userId:   { type: String, required: true } 
  }, { timestamps: true });
  
  PropertySchema.index({
    propertyName: 'text',
    address: 'text',
    city: 'text',
    state: 'text',
    type: 'text',
  });
  
  export default model<IProperty>('Property', PropertySchema);