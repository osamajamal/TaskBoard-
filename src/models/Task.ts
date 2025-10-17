export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

export interface TasksResponse {
  data: Task[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasPrev: boolean;
    hasNext: boolean;
  };
}

export interface CreateTaskPayload {
  title: string;
  description?: string;
  completed?: boolean;
}

export interface UpdateTaskPayload {
  title?: string;
  description?: string;
  completed?: boolean;
}

export type TaskFilter = 'all' | 'pending' | 'completed';
