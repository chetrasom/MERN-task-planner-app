export interface Task {
    _id: string;
    task: string;
    taskDone: boolean;
    color: "red" | "green" | "blue" | "yellow" | "pink" | "gray" | "orange";
    createdAt: string;
    updatedAt: string;
    __v: number;
}