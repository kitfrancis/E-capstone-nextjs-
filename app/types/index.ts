export enum Role {
    STUDENT = "STUDENT",
    INSTRUCTOR = "INSTRUCTOR",
    ADVISER = "ADVISER"
}

export interface User {
    id: string;
    name: string;
    email: string;
    role: Role;
    teamId?: string;
    team?: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface Team{
    id: string,
    name: string,
    description?:string |null;
    code: string;
    members: User[];
    createdAt: Date;
    updatedAt: Date;
}