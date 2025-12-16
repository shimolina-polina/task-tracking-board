import axios from 'axios';
import type { Board, Task, CreateTaskRequest, MoveTaskRequest, CreateBoardRequest, ApiResponse } from '../../../../types/board';

const API_BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const boardApi = {
  async getBoards(): Promise<Board[]> {
    const response = await api.get<ApiResponse<Board[]>>('/boards');
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    throw new Error(response.data.error || 'Failed to fetch boards');
  },

  async getBoardById(boardId: string): Promise<Board> {
    const response = await api.get<ApiResponse<Board>>(`/boards/${boardId}`);
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    throw new Error(response.data.error || 'Failed to fetch board');
  },

  async createBoard(boardData: CreateBoardRequest): Promise<Board> {
    const response = await api.post<ApiResponse<Board>>('/boards', boardData);
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    throw new Error(response.data.error || 'Failed to create board');
  },

  async createTask(taskData: CreateTaskRequest): Promise<Task> {
    const response = await api.post<ApiResponse<Task>>('/boards/tasks', taskData);
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    throw new Error(response.data.error || 'Failed to create task');
  },

  async moveTask(moveData: MoveTaskRequest): Promise<Task> {
    const response = await api.patch<ApiResponse<Task>>('/boards/tasks/move', moveData);
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    throw new Error(response.data.error || 'Failed to move task');
  },

  async deleteTask(taskId: string): Promise<void> {
    const response = await api.delete<ApiResponse<void>>(`/boards/tasks/${taskId}`);
    if (!response.data.success) {
      throw new Error(response.data.error || 'Failed to delete task');
    }
  },
};