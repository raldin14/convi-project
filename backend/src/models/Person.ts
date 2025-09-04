import { Schema, model } from "mongoose";
import { IPerson } from "../utils/interfaces/IPerson";

export const PersonSchema = new Schema({
  firstname: { type: String, required: true },
  lastname:  { type: String, required: true },
  phone:     { type: String },
  email:     { type: String },
  address:   { type: String },
  picture:   { type: String }
}, { timestamps: true }); 

export default model<IPerson>('Person', PersonSchema);