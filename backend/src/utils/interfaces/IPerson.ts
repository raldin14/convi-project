export interface IPerson extends Document {
    firstname: string;
    lastname: string;
    phone?: string;
    email?: string;
    address?: string;
    picture?:   string;
}