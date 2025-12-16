export enum TaskStatus {
  BACKLOG = 'BACKLOG',
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  TESTING = 'TESTING',
  PRODUCTION = 'PRODUCTION'
}

export enum Priority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT'
}


export interface Tag {
  id: number;
  label: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  position: number;
  priority: Priority;
  boardId: string;
  createdAt: Date;
  updatedAt: Date;
  assignee: string;
  tags: Tag[];
}

export interface Board {
  id: string;
  title: string;
  description: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
  tasks: Task[];
}

export interface CreateTaskRequest {
  title: string;
  description: string;
  boardId: string;
  assignee?: string;
  tags?: Tag[];
  priority?: Priority
  
}

export interface CreateBoardRequest {
  title: string;
  description: string;
}