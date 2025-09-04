import { Schema, model } from "mongoose";
import { PersonSchema } from "./Person";
import { IUser } from "../utils/interfaces/IUser";

const UserSchema = new Schema({
    email:    { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role:     { type: String, enum: ['admin', 'agent', 'owner', 'user'], default: 'user' },
    isActive:   { type: Boolean, default: true },
    person:   { type: PersonSchema, required: true }
  }, { timestamps: true });
  
  export default model<IUser>('User', UserSchema);