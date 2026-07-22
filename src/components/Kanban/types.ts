export type Priority = "High" | "Medium" | "Low";

export interface Task {
  id: number;
  title: string;
  priority: Priority;
}

export interface ColumnData {
  id: string;
  title: string;
  tasks: Task[];
}