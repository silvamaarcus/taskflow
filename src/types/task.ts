export interface Task {
  id: string;
  title: string;
  description: string;
  createdAt: Date;
}

export interface TaskFormValues {
  title: string;
  description?: string;
}
