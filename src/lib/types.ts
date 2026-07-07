export type Role = "USER" | "ADMIN"
export type HabitLogStatus = "DONE" | "SKIPPED"

export interface User {
    id: string;
    email: string;
    displayName: string;
    role: Role;
    timezone: string;
    createdAt: string;
}

export interface Habbit {
    id: string;
    userId: string;
    name: string;
    description: string | null;
    color: string;
    isArchieved: boolean;
    createdAt: string;
}

export interface HabitLog {
    id: string;
    habitId: string;
    date: string;
    status: HabitLogStatus;
    note: string | null;
    createdAt: string;
}