export type TaskStatus = "completed" | "pending";

export type Task = {
  id: string;
  title: string;
  description: string;
  isCompleted: boolean;
  createdAt: string;
};

export type TaskFilter = "all" | TaskStatus;
