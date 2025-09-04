import { PersonSchema } from "../../models/Person";

export interface IUser extends Document {
    email: string;
    password: string;
    role: 'admin' | 'agent' | 'owner' | 'user';
    isActive: boolean;
    person: typeof PersonSchema;
  }