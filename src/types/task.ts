export type TaskStatus = 'pendente' | 'em_progresso' | 'concluida';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: Date;
}

export interface TaskFormValues {
  title: string;
  description: string;
  status: TaskStatus;
}
