import { IPerson } from "./IPerson";

export interface ITenant extends IPerson {
    unitNumber?: string;
    leaseStart?: Date;
    leaseEnd?: Date;
}