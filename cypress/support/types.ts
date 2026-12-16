export type UserRole = "analyst" | "reviewer" | "intruder";

export interface User {
    email: string;
    password: string;
}

export type Users = Record<UserRole, User>;

export interface Sample {
    id: string;
    name: string;
    instrument: string;
    massDa: number;
    status: "Processed" | "Queued" | "Failed";
}