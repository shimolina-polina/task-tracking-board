export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  boardId: string;
  createdAt: string;
  updatedAt: string;
  assignee: string;
  priority: 'low' | 'medium' | 'high'
  tags: {id: number; label: string}[]
}

export interface Board {
  id: string;
  title: string;
  description: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
  tasks: Task[];
}

export const TaskStatus = {
  BACKLOG: 'backlog',
  IN_PROGRESS: 'in_progress',
  REVIEW: 'review',
  TESTING: 'testing',
  PRODUCTION: 'production'
} as const;

export type TaskStatus = typeof TaskStatus[keyof typeof TaskStatus];


export interface CreateTaskRequest {
  title: string;
  description: string;
  boardId: string;
}

export interface MoveTaskRequest {
  taskId: string;
  newStatus: TaskStatus;
  newPosition: number;
}

export interface CreateBoardRequest {
  title: string;
  description: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}